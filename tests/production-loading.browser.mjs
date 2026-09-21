import assert from 'node:assert/strict';
import {chromium} from 'playwright';
// Run after npm run build and npm run preview -- --port 4175.
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL??'chrome'});
try {
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:6});
  await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular4g'});
  const start=performance.now();await page.goto(process.env.TEST_URL??'http://localhost:4175/?view=entrance',{waitUntil:'domcontentloaded'});
  await page.locator('#loadingScreen').waitFor({state:'detached',timeout:90000});
  const readyMs=Math.round(performance.now()-start);
  assert.equal(await page.locator('#app').getAttribute('aria-busy'),'false');
  assert.equal(requests.some(url=>url.includes('park-reference.webp')||/fonts\.(googleapis|gstatic)\.com/.test(url)),false);
  await page.getByRole('button',{name:'控制乐高小人',exact:true}).tap();assert.equal(await page.locator('#characterHud').isVisible(),true);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({production:true,cpuSlowdown:6,downloadMbps:1.6,latencyMs:100,cache:false,readyMs,characterMode:true,errors}));
}finally{await browser.close();}
