import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {createParkNavigation} from '../src/park-navigation.ts';

const bounds={minX:-30,maxX:30,minZ:-30,maxZ:30};
const material=new THREE.MeshBasicMaterial();
function box(root,x,y,z,w,h,d,instanced=true,rotation=new THREE.Quaternion()) {
  const geometry=new THREE.BoxGeometry(w,h,d);
  const mesh=instanced?new THREE.InstancedMesh(geometry,material,1):new THREE.Mesh(geometry,material);
  if(instanced)mesh.setMatrixAt(0,new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),rotation,new THREE.Vector3(1,1,1)));
  else {mesh.position.set(x,y,z);mesh.quaternion.copy(rotation);}
  root.add(mesh);return mesh;
}
function traverse(surface,points,feet) {
  for(const [x,z] of points) {
    const next=surface.heightAt(x,z,feet);
    assert.notEqual(next,null,`Blocked at ${x}, ${z}, from height ${feet}`);
    feet=next;
  }
  return feet;
}

for(const instanced of [true,false])test(`climbs and descends consecutive 0.59-unit stairs (${instanced?'instances':'meshes'})`,()=>{
  const park=new THREE.Group();
  box(park,0,-.1,0,20,.2,20);
  for(let i=0;i<8;i++)box(park,0,(i+1)*.59/2,-i*.6,3,(i+1)*.59,.6,instanced);
  const surface=createParkNavigation(park,bounds);
  const points=Array.from({length:61},(_,i)=>[0,1-i*.086]);
  const top=traverse(surface,points,0);
  assert.ok(Math.abs(top-8*.59)<1e-6);
  assert.ok(Math.abs(traverse(surface,points.toReversed(),top))<1e-6);
});

test('oriented bridge beams support a rising and falling walk without false body collisions',()=>{
  const park=new THREE.Group(),start=new THREE.Vector3(-4,.3,0),end=new THREE.Vector3(4,3.3,0);
  const direction=end.clone().sub(start),rotation=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),direction.clone().normalize());
  const midpoint=start.clone().add(end).multiplyScalar(.5);
  box(park,midpoint.x,midpoint.y,0,.24,direction.length(),3,true,rotation);
  const surface=createParkNavigation(park,bounds),points=Array.from({length:77},(_,i)=>[-3.8+i*.1,0]);
  const top=traverse(surface,points,.5);
  assert.ok(top>3.3);
  assert.ok(traverse(surface,points.toReversed(),top)<.7);
});

test('footprint bridges small brick seams without dropping off an elevated path',()=>{
  const park=new THREE.Group();
  for(let i=0;i<8;i++)box(park,i*.8,3.9,0,.72,.2,3);
  const surface=createParkNavigation(park,bounds);
  for(let x=0;x<5.6;x+=.04)assert.ok(Math.abs(surface.heightAt(x,0,4)-4)<1e-6,`Lost support at ${x}`);
  assert.equal(surface.heightAt(12,0,4),null,'A real gap must not teleport the player to ground level');
});

test('steps still require headroom, and tall walls remain impassable across cell boundaries',()=>{
  const park=new THREE.Group();
  box(park,0,-.1,0,20,.2,20);
  box(park,0,.3,0,3,.6,3);
  box(park,0,2.3,0,3,.2,3,false);
  box(park,8.1,4,0,.1,8,3);
  box(park,-8,4,0,2,8,3,false);
  const surface=createParkNavigation(park,bounds);
  assert.equal(surface.heightAt(0,0,0),null,'A step must not push the head into a low roof');
  assert.equal(surface.heightAt(7.95,0,0),null,'The body overlaps a wall in the adjacent spatial cell');
  assert.equal(surface.heightAt(-8,0,0),null,'A tall ordinary mesh also blocks the player');
  assert.equal(surface.heightAt(4,0,0),0,'Open paths still work');
});

test('a podium lip covering two stair risers is reachable, but a high ledge is not',()=>{
  const park=new THREE.Group();
  box(park,0,.295,1,3,.59,1);
  box(park,0,1.38,0,3,.68,1,false);
  box(park,5,1.05,0,3,2.1,1);
  const surface=createParkNavigation(park,bounds);
  assert.ok(Math.abs(surface.heightAt(0,.6,.59)-1.72)<1e-6);
  assert.equal(surface.heightAt(5,0,.59),null);
});

test('large mesh paths preserve heights, holes and camera obstruction across spatial cells',()=>{
  const park=new THREE.Group(),geometry=new THREE.RingGeometry(3,13,128,16);
  geometry.rotateX(-Math.PI/2);
  const path=new THREE.Mesh(geometry,material);path.position.y=3;park.add(path);
  const surface=createParkNavigation(park,bounds);
  for(let x=-11;x<=11;x+=.1)assert.ok(Math.abs(surface.heightAt(x,5,3)-3)<1e-6);
  assert.equal(surface.heightAt(0,0,3),null,'Spatial chunks must preserve the hole');
  const distance=surface.cameraDistance(new THREE.Vector3(0,1,5),new THREE.Vector3(0,7,5));
  assert.ok(Math.abs(distance-1.65)<1e-6);
});

for(const instanced of [true,false])test(`water and planted ground block shortcuts but bridges and paths remain open (${instanced})`,()=>{
  const park=new THREE.Group();
  box(park,0,-.1,0,24,.2,24,instanced).name='lake water';
  box(park,0,.35,0,2,.2,20,instanced).name='pedestrian bridge';
  box(park,7,.15,0,6,.3,20,instanced).name='planted lawn';
  box(park,7,.15,0,2,.3,20,instanced).name='garden path';
  const surface=createParkNavigation(park,bounds);
  assert.equal(surface.heightAt(-5,0,0),null,'Water at ground level must not use fallback ground');
  assert.equal(surface.heightAt(5,0,.3),null,'Lawn is not a pedestrian shortcut');
  assert.ok(Math.abs(surface.heightAt(0,0,.45)-.45)<1e-6,'Bridge remains walkable above water');
  assert.ok(Math.abs(surface.heightAt(7,0,.3)-.3)<1e-6,'Path wins over coplanar lawn');
});

test('explicit walkability overrides surface names without banning colored paths',()=>{
  const park=new THREE.Group();
  const allowed=box(park,-6,.1,0,3,.2,3);allowed.name='water deck';allowed.userData.walkable=true;
  const blocked=box(park,0,.1,0,3,.2,3);blocked.name='pedestrian path';blocked.userData.walkable=false;
  const blue=box(park,6,.1,0,3,.2,3,false);blue.material=new THREE.MeshBasicMaterial({color:'#0099ff'});
  const surface=createParkNavigation(park,bounds);
  assert.ok(surface.heightAt(-6,0,.2)>0);assert.equal(surface.heightAt(0,0,.2),null);assert.ok(surface.heightAt(6,0,.2)>0);
});
