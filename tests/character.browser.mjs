import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const url=process.env.TEST_URL??'http://localhost:5175';
const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
const errors=[];
async function open(options) {
  const page=await browser.newPage(options);page.on('pageerror',e=>errors.push(e.stack));
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,body:await response.text()+'\nrenderer.setAnimationLoop(null);renderer.setAnimationLoop=()=>{};window.__playerQA={renderer,player,camera,characterCamera,characterOrbit,characterInput,characterMotion,walkSurface,updateCharacter,renderScene,respawnPlayer,park};'});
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
async function checkFollowFraming(page) {
  const result=await page.evaluate(()=>{
    const q=window.__playerQA,read=q.characterInput.read,results=[];
    try {
      for(const running of [false,true]) {
        q.respawnPlayer();
        for(const direction of [1,-1]) {
          q.characterInput.read=()=>({x:0,forward:direction,running});
          let minRatio=1,maxStep=0,previous=q.camera.position.distanceTo(q.characterOrbit.target),collisions=0;
          const count=running?450:1000,start=performance.now();
          for(let i=0;i<count;i++) {
            q.updateCharacter(1/60);
            const distance=q.camera.position.distanceTo(q.characterOrbit.target);
            minRatio=Math.min(minRatio,distance/q.characterCamera.position.distanceTo(q.characterOrbit.target));
            maxStep=Math.max(maxStep,Math.abs(distance-previous));previous=distance;
            if(q.walkSurface.cameraDistance(q.characterOrbit.target,q.camera.position)<distance-1e-5)collisions++;
          }
          results.push({running,direction,minRatio,maxStep,collisions,updateMs:(performance.now()-start)/count,fov:q.camera.fov,zoom:q.camera.zoom});
        }
      }
    } finally {q.characterInput.read=read;q.respawnPlayer();q.renderScene();}
    return results;
  });
  for(const r of result) {
    assert.ok(r.minRatio>.999,'Gate and street roofs must not trigger automatic close-ups');
    assert.ok(r.maxStep<.001,'Walking and running keep a stable camera distance');
    assert.equal(r.collisions,0);assert.equal(r.fov,42);assert.equal(r.zoom,1);
  }
  return result;
}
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
  // The camera fits below the Brick Street roof without magnifying the player.
  await reset(desktop);await desktop.keyboard.down('KeyW');await frames(desktop,540);await desktop.keyboard.up('KeyW');
  const cameraState=await desktop.evaluate(()=>{const q=window.__playerQA;return {actual:q.camera.position.distanceTo(q.characterOrbit.target),desired:q.characterCamera.position.distanceTo(q.characterOrbit.target),z:q.player.root.position.z,actualY:q.camera.position.y,desiredY:q.characterCamera.position.y};});
  assert.ok(cameraState.z<18);assert.ok(Math.abs(cameraState.actual-cameraState.desired)<.001);
  assert.ok(cameraState.actualY<cameraState.desiredY-1);
  console.log(JSON.stringify({desktop:'pass',walk:distance(start,walked),run:distance(start,ran),roofAvoidance:cameraState}));
  console.log(JSON.stringify({desktopStableFraming:await checkFollowFraming(desktop)}));
  const beforeZoom=await desktop.evaluate(()=>window.__playerQA.camera.position.distanceTo(window.__playerQA.characterOrbit.target));
  await desktop.mouse.move(700,450);await desktop.mouse.wheel(0,180);await frames(desktop,120);
  assert.ok(await desktop.evaluate(()=>window.__playerQA.camera.position.distanceTo(window.__playerQA.characterOrbit.target))>beforeZoom+.2,'Manual wheel zoom still works');
  // These model paths include tilted bridge beams, tiny seams, ordinary stairs
  // Routes start on the lowest steps, clear of the water and planted verges.
  // Also checks a decorative podium lip covering two of the carousel's stair risers.
  assert.equal(await desktop.evaluate(()=>window.__playerQA.walkSurface.heightAt(0,-61,.8)),null,'The lake cannot support the player');
  const routes=await desktop.evaluate(()=>{
    const q=window.__playerQA,results=[];
    const routes=[
      {name:'left lake bridge',start:[-40,-52.5],end:[-13,-74],feet:1.05,peak:4.9},
      {name:'right lake bridge',start:[40,-52.5],end:[13,-74],feet:1.05,peak:4.9},
      {name:'lakefront stairs',start:[0,-69.9],end:[0,-73],feet:1,peak:1.9},
      {name:'carousel stairs beside tree',start:[24,-4.5],end:[24,-8.5],feet:1.3,peak:4.8},
      {name:'north island bridge',start:[29,-174],end:[35,-222],feet:1.17,peak:4.3},
    ];
    for(const route of routes)for(const running of [false,true]) {
      q.player.root.position.set(route.start[0],route.feet,route.start[1]);
      q.characterCamera.position.set(0,10,20);q.characterCamera.lookAt(0,0,0);q.characterCamera.updateMatrixWorld();
      let peak=route.feet;
      for(const [start,end] of [[route.start,route.end],[route.end,route.start]]) {
        const dx=end[0]-start[0],dz=end[1]-start[1],length=Math.hypot(dx,dz),speed=running?11.5:5.2;
        let remaining=length;
        while(remaining>1e-8) {
          const distance=Math.min(remaining,speed/60);
          q.characterMotion.update({x:dx/length,forward:-dz/length,running},q.characterCamera,distance/speed);
          peak=Math.max(peak,q.player.root.position.y);remaining-=distance;
        }
        results.push({name:route.name,running,peak,requiredPeak:route.peak,error:Math.hypot(q.player.root.position.x-end[0],q.player.root.position.z-end[1])});
      }
    }
    return results;
  });
  for(const route of routes) {
    assert.ok(route.error<.01,`${route.name} ${route.running?'running':'walking'} blocked: ${route.error}`);
    assert.ok(route.peak>route.requiredPeak,`${route.name} must use the elevated surface`);
  }
  console.log(JSON.stringify({parkPaths:'pass',routes:5,walkAndRunBothDirections:routes.length}));
  await desktop.close();

  const mobile=await open({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  console.log(JSON.stringify({mobileStableFraming:await checkFollowFraming(mobile)}));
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
  await reset(mobile);
  const beforePinch=await mobile.evaluate(()=>window.__playerQA.camera.position.distanceTo(window.__playerQA.characterOrbit.target));
  await touch('touchStart',[{x:130,y:420,id:1},{x:250,y:420,id:2}]);
  for(let i=1;i<=5;i++)await touch('touchMove',[{x:130-i*5,y:420,id:1},{x:250+i*5,y:420,id:2}]);
  await touch('touchEnd',[]);await frames(mobile,120);
  assert.ok(await mobile.evaluate(()=>window.__playerQA.camera.position.distanceTo(window.__playerQA.characterOrbit.target))<beforePinch-.2,'Manual pinch zoom still works');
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
