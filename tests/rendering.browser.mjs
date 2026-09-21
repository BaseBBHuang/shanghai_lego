import assert from 'node:assert/strict';
import { chromium } from 'playwright';

// Run against Vite so diagnostics stay out of the production application.
const url = process.env.TEST_URL ?? 'http://localhost:5175';
const browser = await chromium.launch({headless: true, ...(process.env.BROWSER_CHANNEL ? {channel: process.env.BROWSER_CHANNEL} : {})});
const errors = [];
const pages = [];
for (const reference of [false, true]) {
  const page = await browser.newPage({viewport: {width: 430, height: 932}, deviceScaleFactor: 2, isMobile: true, hasTouch: true});
  page.on('pageerror', error => errors.push(error.stack));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.route('**/src/main.ts*', async route => {
    const response = await route.fetch();
    await route.fulfill({response, body: await response.text() + '\nrenderer.setAnimationLoop(null); window.__qa={renderer,scene,camera,park,orbit,animate,shadowCache,geometryDetail,renderScene,setLandmark,landmarks,player,activateCharacter};'});
  });
  if (reference) await page.route('**/src/cached-shadows.ts*', async route => {
    const response = await route.fetch(), source = await response.text();
    assert.ok(source.includes('const rects = dirtyRects();'), 'Full-map shadow oracle must remain active');
    await route.fulfill({response, body: source.replace('const rects = dirtyRects();', 'const rects = [{x:0,y:0,right:map.width,top:map.height}];')});
  });
  pages.push(page);
}

async function open(view) {
  for (const page of pages) {
    await page.goto(`${url}/?view=${view}`);
    await page.waitForFunction(() => window.__qa);
    await page.evaluate(() => document.fonts.ready);
  }
}

async function frame(page, time) {
  return page.evaluate(time => {
    const q = window.__qa;
    q.park.update(time); q.renderScene();
    return q.renderer.domElement.toDataURL();
  }, time);
}

async function difference(before, after) {
  if (before === after) return {mean:0, large:0};
  return pages[0].evaluate(async ({before, after}) => {
    const a=new Image(),b=new Image();a.src=before;b.src=after;await Promise.all([a.decode(),b.decode()]);
    const c=document.createElement('canvas');c.width=a.width;c.height=a.height;const ctx=c.getContext('2d');
    ctx.drawImage(a,0,0);const ad=ctx.getImageData(0,0,c.width,c.height).data;
    ctx.drawImage(b,0,0);const bd=ctx.getImageData(0,0,c.width,c.height).data;
    let sum=0,large=0;
    for(let i=0;i<ad.length;i+=4){let max=0;for(let j=0;j<3;j++){const d=Math.abs(ad[i+j]-bd[i+j]);max=Math.max(max,d);sum+=d;}if(max>16)large++;}
    return {mean:sum/(c.width*c.height*3),large:large/(c.width*c.height)};
  }, {before,after});
}

try {
  for (const view of ['entrance','overview','coast','kingdom','monkie-kid']) {
    await open(view);
    for (const time of [12000,38000,140000,1000]) {
      const actual=await frame(pages[0],time),reference=await frame(pages[1],time);
      const diff=await difference(reference,actual);
      assert.ok(diff.mean < .002 && diff.large < .00002, `${view}/${time}: moving-shadow residue ${JSON.stringify(diff)}`);
    }
    // Compare the screen-error bound against rendering the original full detail.
    const reduced=await frame(pages[0],12000);
    const full=await pages[0].evaluate(()=>{
      const q=window.__qa, update=q.geometryDetail.update;
      q.geometryDetail.fullQuality();q.geometryDetail.update=()=>{};
      q.renderScene();const image=q.renderer.domElement.toDataURL();q.geometryDetail.update=update;return image;
    });
    const detailDiff=await difference(full,reduced);
    assert.ok(detailDiff.mean < .35 && detailDiff.large < .005, `${view}: detail changed visible appearance ${JSON.stringify(detailDiff)}`);
    console.log(JSON.stringify({view,shadows:'pass',detailDiff}));
  }

  for(const page of pages)await page.evaluate(()=>window.__qa.activateCharacter());
  for(const [x,z,yaw,visible] of [[-19.5,58,Math.PI,true],[-18,55,.8,true],[-22,54,2.4,true],[-19.5,58,0,false],[-19.5,58,0,true]]) {
    for(const page of pages)await page.evaluate(({x,z,yaw,visible})=>{
      const p=window.__qa.player;p.root.position.set(x,.67,z);p.root.rotation.y=yaw;p.root.visible=visible;p.pose(.2,true,1/60);
    },{x,z,yaw,visible});
    const diff=await difference(await frame(pages[1],12000),await frame(pages[0],12000));
    assert.ok(diff.mean<.002&&diff.large<.00002,`Player leaves shadow residue ${JSON.stringify(diff)}`);
  }
  console.log(JSON.stringify({playerShadows:'pass'}));

  const page=pages[0];
  const audit=await page.evaluate(()=>{
    const q=window.__qa, objects=[],missing=new Set();q.park.world.traverse(o=>objects.push(o));
    const key=o=>[...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray(),o.visible,o.instanceMatrix?.version].join(',');
    let previous=objects.map(key);
    for(const time of [0,17831,52321,140000]){
      q.park.update(time);
      objects.forEach((object,i)=>{const value=key(object);if(previous[i]!==value&&!object.userData.animated&&!object.userData.renderManaged)missing.add(object.name);previous[i]=value;});
    }
    return [...missing];
  });
  assert.deepEqual(audit,[]);
  await page.goto(`${url}/?view=entrance`);await page.waitForFunction(()=>window.__qa);
  await page.evaluate(()=>window.__qa.renderer.setAnimationLoop(window.__qa.animate));
  const cdp=await page.context().newCDPSession(page);
  const pose=()=>page.evaluate(()=>({position:window.__qa.camera.position.toArray(),distance:window.__qa.camera.position.distanceTo(window.__qa.orbit.target)}));
  const before=await pose();
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:180,y:570,id:1}]});
  for(let i=1;i<=20;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:180+i*4,y:570+i*2,id:1}]});await page.waitForTimeout(16);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const dragged=await pose();assert.notDeepEqual(before.position,dragged.position);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:140,y:570,id:1},{x:270,y:570,id:2}]});
  for(let i=1;i<=15;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:140-i*3,y:570,id:1},{x:270+i*3,y:570,id:2}]});await page.waitForTimeout(16);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.ok((await pose()).distance<dragged.distance);
  await page.locator('#resetBtn').tap();await page.waitForTimeout(1200);
  await page.setViewportSize({width:932,height:430});await page.waitForTimeout(200);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.setViewportSize({width:430,height:932});
  const recovery=await page.evaluate(async()=>{
    const q=window.__qa;q.renderer.setAnimationLoop(null);q.park.update(31000);q.renderScene();
    const before=q.renderer.domElement.toDataURL();q.shadowCache.invalidate();q.renderScene();const rebuilt=q.renderer.domElement.toDataURL();
    q.renderer.forceContextLoss();await new Promise(r=>setTimeout(r,100));
    const restored=new Promise(r=>q.renderer.domElement.addEventListener('webglcontextrestored',r,{once:true}));q.renderer.forceContextRestore();await restored;
    q.renderScene();return {rebuilt:before===rebuilt,restored:before===q.renderer.domElement.toDataURL()};
  });
  assert.deepEqual(recovery,{rebuilt:true,restored:true});assert.deepEqual(errors,[]);
  console.log(JSON.stringify({touchDrag:true,pinch:true,reset:true,orientation:true,recovery,animationAudit:true,errors}));
} finally { await browser.close(); }
