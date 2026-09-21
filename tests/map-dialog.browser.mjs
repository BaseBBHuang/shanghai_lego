import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL??'chrome'});
try {
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const errors=[],requests=[];let mapAttempts=0;
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
  await page.route('**/park-reference.webp',async route=>{
    if(++mapAttempts===1)await route.abort();else await route.continue();
  });
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,body:await response.text()+'\nwindow.__mapQA={renderer,scene};window.__sceneFrames=0;const originalRender=renderer.render;renderer.render=function(...args){if(args[0]===scene)window.__sceneFrames++;return originalRender.apply(this,args);};'});
  });
  await page.goto(process.env.TEST_URL??'http://localhost:5175');
  await page.waitForFunction(()=>window.__mapQA);await page.locator('#loadingScreen').waitFor({state:'detached'});await page.evaluate(()=>document.fonts.ready);
  assert.equal(mapAttempts,0,'Hidden map must not download on startup');
  assert.ok(requests.some(url=>url.includes('/fonts/')),'Local font faces are actually used');
  assert.equal(requests.some(url=>/fonts\.(googleapis|gstatic)\.com/.test(url)),false);
  await page.getByRole('button',{name:'控制乐高小人',exact:true}).tap();
  await page.locator('#mapBtn').focus();await page.locator('#mapBtn').tap();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.querySelector('#mapModal').contains(document.activeElement)),true,'Focus is trapped immediately, including during the opening transition');
  await page.locator('#mapRetry').waitFor({state:'visible'});
  assert.equal(mapAttempts,1);assert.equal(await page.locator('#mapModal').getAttribute('aria-busy'),'false');
  for(const key of ['Tab','Tab','Shift+Tab']) {
    await page.keyboard.press(key);
    assert.equal(await page.evaluate(()=>document.querySelector('#mapModal').contains(document.activeElement)),true);
  }
  assert.equal(await page.locator('#mapBtn').evaluate(el=>Boolean(el.closest('[inert]'))),true);
  await page.waitForTimeout(100);const stopped=await page.evaluate(()=>window.__sceneFrames);await page.waitForTimeout(350);
  assert.equal(await page.evaluate(()=>window.__sceneFrames),stopped,'No 3D frames behind modal');
  await page.locator('#mapRetry').tap();
  await page.waitForFunction(()=>{const img=document.querySelector('.map-card img');return img.complete&&img.naturalWidth>0;});
  assert.equal(mapAttempts,2);assert.equal(await page.locator('.map-status').isVisible(),false);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#mapModal').getAttribute('aria-hidden'),'true');
  assert.equal(await page.locator('#characterHud').isVisible(),true,'Escape closes map without leaving character mode');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'mapBtn');
  assert.equal(await page.locator('#mapBtn').evaluate(el=>Boolean(el.closest('[inert]'))),false);
  await page.waitForFunction(frames=>window.__sceneFrames>frames,stopped);
  await page.locator('#mapBtn').tap();await page.locator('#closeMap').tap();assert.equal(mapAttempts,2,'Reopening reuses the loaded map');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({lazyMap:true,localFonts:true,focusTrap:true,retry:true,backgroundPaused:true,resume:true,mobile:true}));
}finally{await browser.close();}
