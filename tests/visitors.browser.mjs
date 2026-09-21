import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
const errors=[];
try {
  for(const mobile of [false,true]) {
    const page=await browser.newPage(mobile?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1280,height:800},deviceScaleFactor:1});
    page.on('pageerror',e=>errors.push(e.stack));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    await page.route('**/src/main.ts*',async route=>{
      const response=await route.fetch();
      await route.fulfill({response,body:await response.text()+'\nrenderer.setAnimationLoop(null);window.__visitorQA={THREE,park,visitors,renderer,camera,orbit,landmarks,renderScene,walkSurface};'});
    });
    await page.goto(`${process.env.TEST_URL??'http://localhost:5175'}/?view=entrance`);
    await page.waitForFunction(()=>window.__visitorQA,null,{timeout:90000});
    await page.locator('#loadingScreen').waitFor({state:'detached'});
    const audit=await page.evaluate(()=>{
      const q=window.__visitorQA,{THREE}=q,meshes=[],invalid=[];
      q.park.world.traverse(o=>{if(o.userData.visitorCount)meshes.push(o);});
      const matrix=new THREE.Matrix4(),world=new THREE.Matrix4(),position=new THREE.Vector3(),axis=new THREE.Vector3();
      for(const time of [0,2333,9450,19872,41342]) {
        q.park.update(time);q.renderScene();
        for(const mesh of meshes) for(let i=0;i<mesh.count;i++) {
          mesh.getMatrixAt(i,matrix);world.multiplyMatrices(mesh.matrixWorld,matrix);
          for(let j=0;j<3;j++) if(Math.abs(axis.setFromMatrixColumn(world,j).length()-.36)>1e-5)invalid.push({reason:'size',mesh:mesh.name,time});
        }
        q.visitors.forEachWalker(p=>{
          const ground=q.walkSurface.visitorHeightAt(p.x,p.z,p.y);
          if(ground===null||Math.abs(ground-p.y)>.3)invalid.push({reason:'route',time,position:p.toArray(),ground});
        });
      }
      const before=q.renderer.domElement.toDataURL();q.visitors.update(43721);q.renderScene();
      if(before===q.renderer.domElement.toDataURL())invalid.push({reason:'GPU animation is frozen'});
      return {stats:q.visitors.stats,invalid};
    });
    assert.equal(audit.stats.total,624);assert.equal(audit.stats.walking,100);
    assert.deepEqual(audit.invalid,[]);
    // An A/B/A/B comparison in the same scene. These are local browser timings,
    // not a claim about the frame rate of a physical phone.
    const performance=await page.evaluate(async()=>{
      const q=window.__visitorQA,results=[],median=a=>a.toSorted((a,b)=>a-b)[Math.floor(a.length/2)];
      for(const id of ['entrance','overview']) {
        const l=q.landmarks.find(l=>l.id===id);q.camera.position.copy(typeof l.position==='function'?l.position():l.position);q.orbit.target.copy(l.lookAt);q.orbit.update();
        const on=[],off=[],cpu=[];
        for(const enabled of [false,true,false,true]) {
          q.visitors.setWalking(enabled);
          for(let i=0;i<90;i++) {
            await new Promise(requestAnimationFrame);
            const start=window.performance.now();q.park.update(18000+i*16.667);q.renderScene();q.renderer.getContext().finish();
            if(i>=15)(enabled?on:off).push(window.performance.now()-start);
          }
        }
        q.visitors.setWalking(true);
        for(let j=0;j<40;j++) {
          const start=window.performance.now();for(let i=0;i<20;i++)q.visitors.update(20000+(j*20+i)*16.667);
          cpu.push((window.performance.now()-start)/20);
        }
        results.push({view:id,walkingOffMs:median(off),walkingOnMs:median(on),crowdUpdateMs:median(cpu),calls:q.renderer.info.render.calls,triangles:q.renderer.info.render.triangles});
      }
      return results;
    });
    console.log(JSON.stringify({device:mobile?'mobile emulation':'desktop',...audit,performance}));
    await page.close();
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
