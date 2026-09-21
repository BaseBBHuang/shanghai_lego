import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const url=process.env.TEST_URL??'http://localhost:5175';
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
const errors=[];
try {
  const page=await browser.newPage({viewport:{width:1440,height:960}});
  page.on('pageerror',error=>errors.push(error.message));
  let release;
  const download=new Promise(resolve=>{release=resolve;});
  await page.route('**/src/main.ts*',async route=>{
    await download;
    const response=await route.fetch();
    const original=await response.text();
    const body=original.replace('await renderer.compileAsync(scene, camera);',
      'window.__initialView={position:camera.position.toArray(),expected:landmarkPosition(initialLandmark).toArray(),target:orbit.target.toArray(),lookAt:landmarks[initialLandmark].lookAt.toArray()}; await new Promise(resolve=>{window.__allowFirstFrame=resolve;}); await renderer.compileAsync(scene,camera);')
      .replace('renderScene();\nclock.getDelta();','renderScene(); window.__firstFrameDrawn=renderer.info.render.frame>0;\nclock.getDelta();');
    assert.notEqual(body,original,'First-frame delay must be active');
    await route.fulfill({response,body});
  });
  await page.goto(`${url}/?view=entrance`,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#loadingNumber')?.textContent==='04');
  assert.equal(await page.locator('#scene canvas').count(),0,'Loader appears before the model module downloads');
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),true);
  await page.waitForTimeout(200);
  assert.equal(await page.locator('#loadingProgress').getAttribute('aria-valuenow'),'4','Progress cannot advance on a timer');
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:844,height:390},{width:667,height:375}]) {
    await page.setViewportSize(viewport);
    const boxes=await page.evaluate(()=>['.loading-header','.loading-copy','.loading-footer'].map(selector=>{
      const r=document.querySelector(selector).getBoundingClientRect();return {selector,x:r.x,y:r.y,right:r.right,bottom:r.bottom};
    }));
    for(const box of boxes)assert.ok(box.x>=0&&box.y>=0&&box.right<=viewport.width+1&&box.bottom<=viewport.height+1,`${box.selector} outside ${JSON.stringify(viewport)}`);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('.loading-model').evaluate(el=>getComputedStyle(el).animationName),'none');
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>{
    window.__progress=[];
    new MutationObserver(()=>{
      const p=document.querySelector('#loadingProgress');if(p)window.__progress.push(Number(p.getAttribute('aria-valuenow')));
    }).observe(document.querySelector('#loadingProgress'),{attributes:true});
  });
  release();
  await page.waitForFunction(()=>window.__allowFirstFrame,{timeout:60000});
  assert.equal(await page.locator('#loadingScreen').isVisible(),true);
  assert.equal(await page.locator('#loadingProgress').getAttribute('aria-valuenow'),'92');
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),true,'A built model is not ready until its first frame renders');
  const view=await page.evaluate(()=>window.__initialView);
  assert.ok(view.position.every((value,index)=>Math.abs(value-view.expected[index])<1e-8),'The first frame must already show the requested landmark');
  assert.deepEqual(view.target,view.lookAt);
  await page.evaluate(()=>window.__allowFirstFrame());
  await page.waitForSelector('#loadingScreen',{state:'detached',timeout:60000});
  assert.equal(await page.evaluate(()=>window.__firstFrameDrawn),true);
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),false);
  const progress=await page.evaluate(()=>window.__progress);
  assert.ok(progress.length>8);assert.equal(progress.at(-1),100);
  progress.forEach((value,index)=>assert.ok(index===0||value>=progress[index-1]));
  await page.getByRole('button',{name:'控制乐高小人',exact:true}).click();
  assert.equal(await page.locator('#characterHud').isVisible(),true);
  await page.close();

  const failed=await browser.newPage({viewport:{width:390,height:844}});
  failed.on('pageerror',error=>errors.push(error.message));
  await failed.route('**/src/main.ts*',route=>route.abort());
  await failed.goto(url,{waitUntil:'domcontentloaded'});
  await failed.locator('#loadingRetry').waitFor({state:'visible'});
  assert.equal(await failed.locator('#app').evaluate(el=>el.inert),true);
  await failed.unroute('**/src/main.ts*');
  await failed.locator('#loadingRetry').click();
  await failed.waitForSelector('#loadingScreen',{state:'detached',timeout:60000});
  assert.equal(await failed.locator('#app').getAttribute('aria-busy'),'false');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({loading:'pass',firstPaint:true,realProgress:true,firstFrameGate:true,responsive:true,reducedMotion:true,retry:true}));
} finally {await browser.close();}
