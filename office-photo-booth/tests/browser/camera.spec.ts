import { test, expect } from '@playwright/test';
import { mkdtemp, writeFile, appendFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { phonePhoto, frame } from '../fixtures.js';

test('camera import, receipt labels and frame upload recovery', async ({ page }) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'booth camera '));
  try {
    await page.goto('/');
    await page.locator('#new-event').click();
    await page.locator('#event-name').fill('領相測試');
    for (const [o,w,h] of [['landscape',1800,1200],['portrait',1200,1800]] as const) {
      await page.locator('#'+o+'-file').setInputFiles({name:o+'.png',mimeType:'image/png',buffer:await frame(w,h)});
    }
    await page.route('**/api/events', route => route.abort('connectionreset'), {times:1});
    await page.locator('#event-form button[type=submit]').click();
    await expect(page.locator('#event-error')).toContainText('本機工作站');
    await page.locator('#event-form button[type=submit]').click();
    await expect(page.locator('#event-dialog')).toBeHidden();
    await page.locator('#camera-summary').click();
    await page.locator('#camera-path').fill(dir);
    await page.locator('#camera-enable').click();
    await expect(page.locator('#camera-status')).toContainText(dir);
    const image = await phonePhoto();
    const file = path.join(dir,'DSC0001.JPG');
    await writeFile(path.join(dir,'DSC0001.ARW'),image);
    await writeFile(file,image.subarray(0,10));
    await expect(page.locator('#camera-status')).toContainText('DSC0001.JPG');
    await expect(page.locator('.photo-card')).toHaveCount(0);
    await appendFile(file,image.subarray(10));
    await expect(page.locator('.photo-card')).toHaveCount(1);
    await expect(page.locator('.photo-card')).toContainText('#001');
    await expect(page.locator('.photo-card')).toContainText('A7 III');
    await page.locator('#photo-unit').fill('青年中心');
    await page.locator('#print-button').click();
    await expect(page.locator('.job-status')).toHaveText('模擬完成');
    await expect(page.locator('.job-name')).toContainText('#001 · 青年中心');
    await page.reload();
    await expect(page.locator('.photo-card')).toContainText('#001 · 青年中心');
    await page.locator('#lookup').fill('其他');
    await expect(page.locator('.photo-card')).toHaveCount(0);
    await expect(page.locator('#print-button')).toBeDisabled();
    for(const q of ['#001','1','青年','']){
      await page.locator('#lookup').fill(q);
      await expect(page.locator('.photo-card')).toHaveCount(1);
    }
    await page.locator('#photo-unit').fill('家庭組');
    page.once('dialog',d=>d.dismiss());
    await page.locator('#print-button').click();
    await expect(page.locator('.job-name')).toHaveCount(1);
    page.once('dialog',d=>d.accept());
    await page.locator('#print-button').click();
    await expect(page.locator('.job-name').first()).toContainText('#001 · 家庭組');
    await expect(page.locator('.job-name').last()).toContainText('#001 · 青年中心');
    await writeFile(path.join(dir,'DSC0002.jpeg'),image);
    await expect(page.locator('.photo-card')).toHaveCount(2);
    await expect(page.locator('.photo-card').last()).toContainText('#002');
    await rm(file);
    await page.getByRole('button', {name:'重新整理', exact:true}).click();
    await expect(page.locator('.photo-card')).toHaveCount(1);
    await expect(page.locator('#ticket-label')).toContainText('#002');
    await expect(page.locator('.job-name').first()).toContainText('#001 · 家庭組');
    await page.reload();
    await expect(page.locator('.photo-card')).toHaveCount(1);
    await expect(page.locator('.job-name').last()).toContainText('#001 · 青年中心');
    await rm(path.join(dir,'DSC0002.jpeg'));
    await page.locator('#refresh-pool').click();
    await expect(page.locator('#pool-count')).toHaveText('0 張');
    await expect(page.locator('#print-button')).toBeDisabled();
    await writeFile(path.join(dir,'DSC0003.jpeg'),image);
    await expect(page.locator('.photo-card')).toContainText('#003');
    await page.locator('#camera-summary').click();
    await page.locator('#camera-stop').click();
    await expect(page.locator('#camera-status')).toContainText('尚未啟用');
  } finally { await rm(dir,{recursive:true,force:true}); }
});
