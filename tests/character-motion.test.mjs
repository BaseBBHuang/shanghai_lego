import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {createCharacterMotion,WALK_SPEED,RUN_SPEED} from '../src/character-motion.ts';
import {createParkNavigation} from '../src/park-navigation.ts';

function movement(surface={heightAt:()=>0}) {
  const root=new THREE.Group(),camera=new THREE.PerspectiveCamera();
  camera.position.set(0,10,20);camera.lookAt(0,0,0);
  return {root,camera,motion:createCharacterMotion(root,surface)};
}
function advance(world,input,frames=60,delta=1/60) {
  for(let i=0;i<frames;i++)world.motion.update(input,world.camera,delta);
  return world.root.position.clone();
}
test('four directions follow the camera, with constant diagonal speed and faster running',()=>{
  const normal=advance(movement(),{x:0,forward:1,running:false});
  assert.ok(Math.abs(normal.length()-WALK_SPEED)<1e-8);assert.ok(normal.z<0);
  assert.ok(Math.abs(advance(movement(),{x:1,forward:1,running:false}).length()-WALK_SPEED)<1e-8);
  assert.ok(Math.abs(advance(movement(),{x:0,forward:1,running:true}).length()-RUN_SPEED)<1e-8);
  for(const [x,forward] of [[1,0],[-1,0],[0,-1]]) {
    const p=advance(movement(),{x,forward,running:false});assert.equal(Math.sign(p.x),x);assert.equal(Math.sign(p.z)||0,-forward||0);
  }
  const rotated=movement();rotated.camera.position.set(20,10,0);rotated.camera.lookAt(0,0,0);
  assert.ok(advance(rotated,{x:0,forward:1,running:false}).x<0);
});
test('motion is frame-rate independent, stops on release and caps background jumps',()=>{
  const a=movement(),b=movement(),input={x:1,forward:1,running:false};
  advance(a,input,60,1/60);advance(b,input,30,1/30);assert.ok(a.root.position.distanceTo(b.root.position)<1e-8);
  const before=a.root.position.clone();advance(a,{x:0,forward:0,running:true});assert.ok(a.root.position.equals(before));
  a.motion.update(input,a.camera,10);assert.ok(a.root.position.distanceTo(before)<=WALK_SPEED*.05+1e-8);
});
test('fast movement cannot tunnel through thin walls and slides along them',()=>{
  const world=movement({heightAt:(x)=>x>=.28&&x<=.52?null:0});
  advance(world,{x:1,forward:1,running:true},20,.05);
  assert.ok(world.root.position.x<.28);assert.ok(world.root.position.z<-5);
});
test('navigation uses raised floors, blocks walls, preserves passages and avoids camera roofs',()=>{
  const park=new THREE.Group(),material=new THREE.MeshStandardMaterial();
  const floor=new THREE.Mesh(new THREE.BoxGeometry(20,.3,20),material);floor.position.y=.15;park.add(floor);
  const wall=new THREE.InstancedMesh(new THREE.BoxGeometry(2,8,2),material,1);
  wall.setMatrixAt(0,new THREE.Matrix4().makeTranslation(4,4,0));park.add(wall);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(6,.4,6),material);roof.position.y=4;park.add(roof);
  const surface=createParkNavigation(park,{minX:-10,maxX:10,minZ:-10,maxZ:10});
  assert.ok(Math.abs(surface.heightAt(0,0,.3)-.3)<1e-6);
  assert.equal(surface.heightAt(4,0,.3),null);assert.equal(surface.heightAt(11,0,.3),null);
  const distance=surface.cameraDistance(new THREE.Vector3(0,1.5,0),new THREE.Vector3(0,10,0));
  assert.ok(distance>1&&distance<2.4);
  assert.equal(surface.cameraDistance(new THREE.Vector3(-8,1.5,0),new THREE.Vector3(-8,10,0)),8.5,'Clear views keep the exact requested distance');
  assert.ok(surface.heightAt(0,0,.3)!==null,'Camera ray must not corrupt later ground queries');
});
