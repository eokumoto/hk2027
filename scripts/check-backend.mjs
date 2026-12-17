import { chromium, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '4175'], {
  env: { ...process.env, VITE_SUPABASE_URL: 'https://test.supabase.co', VITE_SUPABASE_PUBLISHABLE_KEY: 'test-key', VITE_TRIP_ID: 'test-trip', VITE_SHARED_LOGIN_EMAIL: 'shared@example.com' }, stdio: 'ignore'
});
let browser;
const rows = new Map();
let failWrites = false;
let logins = 0;
try {
  for (let i=0; i<60; i++) { try { if ((await fetch('http://127.0.0.1:4175')).ok) break; } catch {} await new Promise(r => setTimeout(r, 250)); }
  browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  async function device() {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await context.route('https://test.supabase.co/**', async route => {
      const request = route.request();
      const url = new URL(request.url());
      let body = {};
      let status = 200;
      if (url.pathname.includes('/auth/v1/token')) {
        logins++;
        if (request.postDataJSON().password !== 'test-password') { status=400; body={ msg:'Invalid login credentials' }; }
        else body={ access_token:'test-token', refresh_token:'test-refresh', token_type:'bearer', expires_in:3600, user:{ id:'test-user', email:'shared@example.com', aud:'authenticated', role:'authenticated', app_metadata:{}, user_metadata:{}, created_at:new Date().toISOString() } };
      } else if (url.pathname.endsWith('/trips')) body={ id:'test-trip' };
      else if (url.pathname.endsWith('/trip_choices')) {
        if (request.method()==='POST') {
          if (failWrites) { status=403; body={ message:'Denied' }; }
          else { for (const row of request.postDataJSON()) rows.set(row.kind+'/'+row.item_id,row); body=null; }
        } else body=[...rows.values()].filter(r=>!url.searchParams.get('kind') || 'eq.'+r.kind===url.searchParams.get('kind'));
      }
      await route.fulfill({ status, contentType:'application/json', body:JSON.stringify(body) });
    });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4175/#jan-8');
    await page.getByLabel('Secret password').fill('bad');
    await page.getByRole('button', {name:'Open trip',exact:true}).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await page.getByLabel('Secret password').fill('test-password');
    await page.getByRole('button', {name:'Open trip',exact:true}).click();
    await expect(page.locator('#day-title')).toBeVisible();
    return { page, context };
  }
  const a = await device();
  const b = await device();
  await a.page.getByRole('checkbox').first().click();
  await expect.poll(()=>rows.size).toBe(1);
  await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await expect(b.page.getByRole('checkbox').first()).toBeChecked();
  const breakfast = a.page.locator('.stop-card').filter({has:a.page.getByRole('heading',{name:'Breakfast',exact:true})});
  await breakfast.getByRole('button',{name:'Pick restaurant'}).click();
  await a.page.getByRole('button',{name:'Cantonese',exact:true}).click();
  await a.page.getByRole('button',{name:'Dim sum',exact:true}).click();
  await a.page.locator('.restaurant-result').filter({has:a.page.getByRole('heading',{name:'Yum Cha',exact:true})}).getByRole('button',{name:'Choose',exact:true}).click();
  await expect(a.page.getByRole('heading',{name:'Breakfast: Yum Cha',exact:true})).toBeVisible();
  await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));
  await expect(b.page.getByRole('heading',{name:'Breakfast: Yum Cha',exact:true})).toBeVisible();
  const count = logins;
  await b.page.reload();
  await expect(b.page.locator('#day-title')).toBeVisible();
  assert.equal(logins,count,'Reload reuses the saved session');
  await expect(b.page.getByRole('checkbox').first()).toBeChecked();
  const activity = a.page.locator('.stop-card').filter({has:a.page.getByRole('heading',{name:'Hong Kong Palace Museum',exact:true})});
  await activity.getByRole('button',{name:'Switch Hong Kong Palace Museum',exact:true}).click();
  await a.page.getByRole('button',{name:'Switch to this'}).first().click();
  await expect.poll(()=>rows.get('restaurant/jan-8/11:00')?.value).toBe('idea:hkmoa');
  await a.page.getByRole('button',{name:'Switch Hong Kong Palace Museum',exact:true}).click();
  await a.page.getByRole('button',{name:'Rest instead'}).click();
  await expect.poll(()=>rows.get('activity/jan-8/11:00')?.value).toBe('rest');
  await expect(activity).toHaveCount(0);
  failWrites=true;
  await a.page.getByRole('checkbox').first().click();
  await expect(a.page.getByRole('status')).toContainText('Could not load or save');
  assert.equal([...rows.values()].find(r=>r.kind==='booking').value,true);
  console.log('PASS: mocked backend login rejection/success, saved session, shared reads/writes across two devices, switch and rest encoding, and denied-write handling. Not a live Supabase test.');
} finally { await browser?.close(); server.kill(); }
