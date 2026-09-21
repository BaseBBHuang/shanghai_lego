import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const url=process.env.TEST_URL??'http://localhost:5175';
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
const errors=[];
async function open(options) {
  const page=await browser.newPage(options);page.on('pageerror',e=>errors.push(e.stack));
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,body:await response.text()+'\nrenderer.setAnimationLoop(null);window.__playerQA={renderer,player,camera,characterCamera,characterOrbit,characterInput,updateCharacter,renderScene,respawnPlayer,park};'});
  });
  await page.goto(`${url}/?view=coast`);await page.waitForFunction(()=>window.__playerQA);
  await page.getByRole('button',{name:'控制乐高小人',exact:true}).click();
  await frames(page,1);return page;
}
async function frames(page,count=60) {
  return page.evaluate(count=>{
    const q=window.__playerQA;for(let i=0;i<count;i++)q.updateCharacter(1/60);q.park.update(12000);q.renderScene();
    return q.player.root.position.toArray();
  },count);
}
async function reset(page) {await page.getByRole('button',{name:'让小人回到大门'}).click();return frames(page,1);}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[2]-b[2]);
async function center(page,selector) {const b=await page.locator(selector).boundingBox();assert.ok(b);return {x:b.x+b.width/2,y:b.y+b.height/2};}
try {
  const desktop=await open({viewport:{width:1440,height:960}});
  assert.equal(await desktop.getByRole('button',{name:'自由视角'}).count(),0);
  const start=await reset(desktop);
  await desktop.keyboard.down('KeyW');const walked=await frames(desktop);await desktop.keyboard.up('KeyW');
  assert.ok(Math.abs(distance(start,walked)-5.2)<.01);assert.deepEqual(await frames(desktop),walked);
  await reset(desktop);await desktop.keyboard.down('Shift');await desktop.keyboard.down('ArrowUp');
  const ran=await frames(desktop);await desktop.keyboard.up('ArrowUp');await desktop.keyboard.up('Shift');
  assert.ok(Math.abs(distance(start,ran)-11.5)<.01);
  for(const [key,axis,sign] of [['ArrowLeft',0,-1],['ArrowRight',0,1],['ArrowDown',2,1]]) {
    await reset(desktop);await desktop.keyboard.down(key);const moved=await frames(desktop,15);await desktop.keyboard.up(key);
    assert.ok((moved[axis]-start[axis])*sign>1);
  }
  await reset(desktop);await desktop.keyboard.down('KeyW');await frames(desktop,10);
  await desktop.getByRole('button',{name:'打开园区地图'}).click();const paused=await frames(desktop);
  assert.deepEqual(await frames(desktop),paused);await desktop.keyboard.up('KeyW');
  await desktop.getByRole('button',{name:'关闭地图'}).click();assert.deepEqual(await frames(desktop),paused);
  // A blurred window cannot leave a held movement key active.
  await desktop.keyboard.down('KeyW');await desktop.evaluate(()=>window.dispatchEvent(new Event('blur')));
  assert.deepEqual(await frames(desktop),paused);await desktop.keyboard.up('KeyW');
  await desktop.keyboard.press('Escape');
  assert.equal(await desktop.locator('#characterHud').isVisible(),false);
  assert.equal(await desktop.locator('.experience').evaluate(e=>e.classList.contains('coast-view')),true);
  assert.equal(await desktop.evaluate(()=>window.__playerQA.player.root.visible),false);
  await desktop.getByRole('button',{name:'控制乐高小人',exact:true}).click();assert.deepEqual(await frames(desktop),paused);
  // Follow camera must stay on the player side of the Brick Street roof.
  await reset(desktop);await desktop.keyboard.down('KeyW');await frames(desktop,540);await desktop.keyboard.up('KeyW');
  const cameraState=await desktop.evaluate(()=>{const q=window.__playerQA;return {actual:q.camera.position.distanceTo(q.characterOrbit.target),desired:q.characterCamera.position.distanceTo(q.characterOrbit.target),z:q.player.root.position.z};});
  assert.ok(cameraState.z<18);assert.ok(cameraState.actual<cameraState.desired-1);
  console.log(JSON.stringify({desktop:'pass',walk:distance(start,walked),run:distance(start,ran),roofAvoidance:cameraState}));
  await desktop.close();

  const mobile=await open({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const cdp=await mobile.context().newCDPSession(mobile);
  const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  let origin=await reset(mobile),up=await center(mobile,'[data-control="up"]'),run=await center(mobile,'[data-control="run"]');
  await touch('touchStart',[{...up,id:1}]);const touchWalk=await frames(mobile,30);await touch('touchEnd',[]);
  assert.ok(distance(origin,touchWalk)>2.5);assert.deepEqual(await frames(mobile),touchWalk);
  await reset(mobile);await touch('touchStart',[{...up,id:1},{...run,id:2}]);
  assert.equal(await mobile.locator('[data-control="run"]').getAttribute('aria-pressed'),'true');
  const touchRun=await frames(mobile,30);assert.ok(distance(origin,touchRun)>distance(origin,touchWalk)*2);
  // Cancel releases both fingers (OS interruption), not just an ordinary touch end.
  await touch('touchCancel',[]);assert.deepEqual(await frames(mobile),touchRun);
  assert.equal(await mobile.locator('[data-control="run"]').getAttribute('aria-pressed'),'false');
  await reset(mobile);
  const yaw=await mobile.evaluate(()=>window.__playerQA.characterOrbit.getAzimuthalAngle());
  await touch('touchStart',[{x:180,y:420,id:1}]);
  for(let i=1;i<=8;i++)await touch('touchMove',[{x:180+i*9,y:420,id:1}]);
  await touch('touchEnd',[]);await frames(mobile,30);
  assert.notEqual(await mobile.evaluate(()=>window.__playerQA.characterOrbit.getAzimuthalAngle()),yaw);
  for(const viewport of [{width:844,height:390},{width:320,height:568},{width:1024,height:768}]) {
    await mobile.setViewportSize(viewport);await mobile.waitForTimeout(100);await frames(mobile,1);
    assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    for(const selector of ['.direction-pad','.sprint-button','.character-card','.view-switch']) {
      const box=await mobile.locator(selector).boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=viewport.width+1&&box.y+box.height<=viewport.height+1,`${selector} outside ${JSON.stringify(viewport)}`);
    }
  }
  await mobile.getByRole('button',{name:'全景预览',exact:true}).tap();
  assert.equal(await mobile.locator('#characterHud').isVisible(),false);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({mobile:'pass',multiTouchSprint:true,cancelStops:true,rotateCamera:true,orientation:true,errors}));
  await mobile.close();
} finally {await browser.close();}
