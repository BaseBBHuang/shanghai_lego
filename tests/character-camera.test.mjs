import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {createCharacterCamera} from '../src/character-camera.ts';
import {createParkNavigation} from '../src/park-navigation.ts';

function fixture(surface) {
  const camera=new THREE.PerspectiveCamera(42,1.5,.15,3000),desired=camera.clone();
  const target=new THREE.Vector3(0,1.5,0),movement=new THREE.Vector3(),offset=new THREE.Vector3(0,8.5,13);
  const follow=createCharacterCamera(camera,surface);
  function update(dt=1/60) {desired.position.copy(target).add(offset);follow.update(desired,target,movement,dt);}
  return {camera,desired,target,movement,offset,follow,update};
}

test('following movement and stairs preserves distance, FOV and the chosen zoom',()=>{
  let queries=0;
  const q=fixture({cameraDistance(from,to){queries++;return from.distanceTo(to);}});
  q.update(0);
  for(let i=0;i<180;i++) {
    q.movement.set(.04,i%30===0?.4:0,-.08);q.target.add(q.movement);q.update();
    assert.ok(Math.abs(q.camera.position.distanceTo(q.target)-q.offset.length())<1e-9);
    assert.equal(q.camera.fov,42);assert.equal(q.camera.zoom,1);
  }
  assert.ok(queries<=361,'Clear paths need at most two local probes per moving frame');
  q.movement.set(0,0,0);q.offset.multiplyScalar(.7);q.update();
  assert.ok(Math.abs(q.camera.position.distanceTo(q.target)-q.offset.length())<1e-9);
  q.offset.multiplyScalar(2);for(let i=0;i<240;i++)q.update();
  assert.ok(Math.abs(q.camera.position.distanceTo(q.target)-q.offset.length())<.001);
  q.follow.reset();q.target.set(30,2,-40);q.update(0);
  assert.ok(q.camera.position.distanceTo(q.desired.position)<1e-9,'Reset has no stale collision distance');
});

test('passing roof edges in both directions lowers the camera without zoom pulses or clipping',()=>{
  const park=new THREE.Group(),roof=new THREE.Mesh(new THREE.BoxGeometry(12,.4,20),new THREE.MeshBasicMaterial());
  roof.position.set(0,5,0);park.add(roof);
  const surface=createParkNavigation(park,{minX:-50,maxX:50,minZ:-50,maxZ:50}),q=fixture(surface);
  q.target.z=28;q.update(0);let lowered=false;
  for(const step of [-.1,.1])for(let i=0;i<540;i++) {
    q.movement.set(0,0,step);q.target.add(q.movement);q.update();
    const actual=q.camera.position.distanceTo(q.target);
    assert.ok(Math.abs(actual-q.offset.length())<1e-8,'Roofs must not automatically magnify the player');
    assert.ok(surface.cameraDistance(q.target,q.camera.position)>=actual-1e-8,'Camera stays outside the roof');
    lowered ||= q.camera.position.y-q.target.y<4;
  }
  assert.ok(lowered);
  q.movement.set(0,0,0);for(let i=0;i<240;i++)q.update();
  assert.ok(q.camera.position.distanceTo(q.desired.position)<.01,'Open space restores the chosen angle');
});

test('solid walls retain collision protection and a smooth distance fallback',()=>{
  const park=new THREE.Group(),wall=new THREE.Mesh(new THREE.BoxGeometry(30,40,1),new THREE.MeshBasicMaterial());
  wall.position.set(0,20,12);park.add(wall);
  const surface=createParkNavigation(park,{minX:-50,maxX:50,minZ:-50,maxZ:50}),q=fixture(surface);
  q.target.z=-12;q.update(0);let previous=q.camera.position.distanceTo(q.target),shortened=false;
  for(let i=0;i<180;i++) {
    q.movement.set(0,0,.1);q.target.add(q.movement);q.update();
    const actual=q.camera.position.distanceTo(q.target);
    assert.ok(surface.cameraDistance(q.target,q.camera.position)>=actual-1e-8);
    assert.ok(Math.abs(actual-previous)<.4,'Anticipation avoids sudden inward jumps at a wall');
    shortened ||= actual<q.offset.length()-2;previous=actual;
  }
  assert.ok(shortened);
});
