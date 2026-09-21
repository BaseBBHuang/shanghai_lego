import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {runLoadingWork} from '../src/loading-work.ts';
import {Bricks} from '../src/bricks.ts';
import {createParkNavigation,prepareParkNavigation} from '../src/park-navigation.ts';

test('chunked loading yields to pending UI tasks and reports completed work',async()=>{
  let uiRan=false,sawIntermediate=false;
  setTimeout(()=>{uiRan=true;},0);
  function* work(){
    for(let i=1;i<=3;i++) {
      const start=performance.now();while(performance.now()-start<10){}
      yield i/4;
    }
    return 42;
  }
  let last=0;
  const result=await runLoadingWork(work(),async fraction=>{
    assert.ok(fraction>=last);last=fraction;
    if(fraction<1)sawIntermediate=true;
  });
  assert.equal(result,42);assert.equal(last,1);assert.ok(uiRan&&sawIntermediate);
});

test('brick finishing releases construction matrices without duplicating earlier geometry',()=>{
  const root=new THREE.Group(),bricks=new Bricks(root),child=bricks.at(4,0,0);
  bricks.box(0,0,0,1,1,1,'red');child.box(0,0,0,1,1,1,'blue');bricks.finish();
  assert.equal(root.children.reduce((n,m)=>n+m.count,0),2);
  bricks.finish();assert.equal(root.children.reduce((n,m)=>n+m.count,0),2);
  child.box(0,2,0,1,1,1,'green');bricks.finish();
  assert.equal(root.children.reduce((n,m)=>n+m.count,0),3);
});

test('chunked collision preparation preserves bridge heights and camera obstruction',async()=>{
  const root=new THREE.Group(),b=new Bricks(root),bounds={minX:-20,maxX:20,minZ:-20,maxZ:20};
  b.box(0,0,0,20,.3,20,'#ffeebb');b.box(0,.3,0,3,.55,3,'#ffeebb');b.box(4,.3,0,.2,4,4,'#cccccc');b.finish();
  const direct=createParkNavigation(root,bounds),sliced=await runLoadingWork(prepareParkNavigation(root,bounds),async()=>{});
  for(let x=-8;x<8;x+=.1)assert.equal(sliced.heightAt(x,0,.3),direct.heightAt(x,0,.3));
  const from=new THREE.Vector3(0,2,0),to=new THREE.Vector3(7,2,0);
  assert.equal(sliced.cameraDistance(from,to),direct.cameraDistance(from,to));
});
