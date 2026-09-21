import assert from 'node:assert/strict';
import {chromium} from 'playwright';

// CPU throttling is essential: a small viewport alone is still a desktop CPU.
const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL??'chrome',args:['--enable-precise-memory-info']});
const errors=[];
try {
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:6});
  page.on('pageerror',e=>errors.push(e.stack));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.route('**/src/loading.ts*',async route=>{
    const response=await route.fetch(),source=await response.text();
    const body=source.replace('async function loadingStage(value, message, step) {',`async function loadingStage(value, message, step) {
      (window.__stages??=[]).push({value,t:performance.now(),heap:performance.memory.usedJSHeapSize});`);
    assert.notEqual(body,source);await route.fulfill({response,body});
  });
  await page.route('**/src/park-navigation.ts*',async route=>{
    const response=await route.fetch(),source=await response.text();
    const body=source.replace('visitorHeightAt(x, z, feet) {','visitorHeightAt(x, z, feet) { throw new Error("Runtime route search blocks mobile loading");');
    assert.notEqual(body,source);await route.fulfill({response,body});
  });
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,body:await response.text()+'\nrenderer.setAnimationLoop(null);window.__mobileReady={renderer,visitors,park,renderScene,player};'});
  });
  await page.goto(process.env.TEST_URL??'http://localhost:5175/?view=entrance',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.__mobileReady,null,{timeout:90000});
  await page.locator('#loadingScreen').waitFor({state:'detached'});
  const result=await page.evaluate(()=>{
    const q=window.__mobileReady;q.park.update(8000);q.renderScene();
    const stages=window.__stages,preparing=stages.filter(s=>s.value>=66&&s.value<92);
    return {stats:q.visitors.stats,totalMs:stages.at(-1).t-stages[0].t,
      preparationMs:stages.find(s=>s.value===92).t-preparing[0].t,
      maxPreparationGapMs:Math.max(...preparing.slice(1).map((s,i)=>s.t-preparing[i].t)),
      heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576),progress:stages.map(s=>s.value),
      stages:stages.filter((s,i)=>!i||Math.floor(s.value)!==Math.floor(stages[i-1].value))};
  });
  const {progress,...summary}=result;console.log(JSON.stringify(summary));
  assert.equal(result.stats.walking,100);
  assert.equal(result.stats.total,624);
  assert.ok(result.preparationMs<12000,'Preparing the park must not spend tens of seconds in route searches');
  assert.ok(result.maxPreparationGapMs<2000,'Heavy preparation must yield on a throttled CPU');
  result.progress.forEach((p,i)=>assert.ok(!i||p>=result.progress[i-1]));
  assert.equal(result.progress.at(-1),100);
  await page.getByRole('button',{name:'控制乐高小人',exact:true}).tap();
  assert.equal(await page.locator('#characterHud').isVisible(),true);
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
