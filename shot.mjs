import { chromium } from 'playwright';
const B = await chromium.launch();
const errors = [];
// motion ON so leaves animate; capture after a moment
const ctx = await B.newContext({ viewport: { width: 1280, height: 820 } });
const p = await ctx.newPage();
p.on('pageerror', e => errors.push(String(e.message)));
await p.goto('http://localhost:4599/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2600);
await p.screenshot({ path: '/tmp/g-intro-en.png' });
// second frame a bit later to confirm motion
await p.waitForTimeout(1500);
await p.screenshot({ path: '/tmp/g-intro-en2.png' });
// mobile
const m = await B.newContext({ viewport: { width: 390, height: 844 } });
const pm = await m.newPage();
await pm.goto('http://localhost:4599/', { waitUntil: 'networkidle' });
await pm.waitForTimeout(2600);
await pm.screenshot({ path: '/tmp/g-intro-mobile.png' });
console.log('ERRORS:', errors.length ? JSON.stringify(errors) : 'none');
await B.close();
