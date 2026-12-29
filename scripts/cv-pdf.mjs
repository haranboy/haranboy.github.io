// Renders /cv (served by `astro preview`) to public/Harish_Chandran_CV.pdf and public/og.png
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';

const port = 4329;
const server = spawn('npx', ['astro', 'dev', '--port', String(port)], { stdio: 'ignore' });
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    try { up = (await fetch(`http://localhost:${port}/cv`)).ok; } catch { await wait(500); }
  }
  if (!up) throw new Error('dev server did not start');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/cv`, { waitUntil: 'networkidle' });
  await page.pdf({ path: 'public/Harish_Chandran_CV.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(`http://localhost:${port}/`, { waitUntil: 'networkidle' });
  await og.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;800&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1200px;height:630px;background:#ffffff;font-family:'Schibsted Grotesk',sans-serif;display:flex;align-items:center;overflow:hidden">
  <div style="padding:0 70px;flex:1"><div style="font-size:24px;font-weight:500;color:#1d5fd1;margin-bottom:22px">● Open to roles in Dubai / UAE</div>
  <div style="font-size:84px;font-weight:800;line-height:1;color:#0f1720">Harish Chandran</div>
  <div style="font-size:34px;font-weight:500;margin-top:20px;color:#0f1720">Decision Scientist &amp; AI-Enabled Analytics Lead</div>
  <div style="font-size:26px;margin-top:26px;color:#4d5866">12+ yrs · Insurance &amp; finance · Power BI · SQL · Python · LLMs</div></div>
  <img src="http://localhost:${port}/photo.jpg" style="width:330px;height:330px;object-fit:cover;object-position:50% 20%;border-radius:50%;border:10px solid #fff;box-shadow:0 0 0 2px #d9e0ea,0 20px 40px rgb(15 23 32/.15);margin-right:90px">
  </body></html>`, { waitUntil: 'networkidle' });
  await og.screenshot({ path: 'public/og.png' });
  await browser.close();
  console.log('Wrote public/Harish_Chandran_CV.pdf and public/og.png');
} finally {
  server.kill();
}
