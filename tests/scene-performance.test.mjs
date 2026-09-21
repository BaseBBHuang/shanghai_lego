import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { partitionStaticInstances, freezeStaticTransforms, markAnimated } from '../src/scene-performance.ts';
import { batchInstances } from '../src/instance-batches.ts';
import { batchStaticMeshes } from '../src/static-meshes.ts';
import { updateCameraDepth } from '../src/camera-depth.ts';
import { compactGeometry } from '../src/geometry-optimization.ts';
import { registerGeometryDetail, createGeometryDetail } from '../src/geometry-detail.ts';

function landscape(material = new THREE.MeshStandardMaterial()) {
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(8, 3, 4), material, 640);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < mesh.count; i++) {
    matrix.compose(new THREE.Vector3((i % 40 - 20) * 5, 2, (Math.floor(i / 40) - 8) * 5),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * .3),
      new THREE.Vector3(1 + i % 3, .8, 1));
    mesh.setMatrixAt(i, matrix);
    mesh.setColorAt(i, new THREE.Color().setHSL(i / mesh.count, .6, .5));
  }
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

function instances(root) {
  root.updateMatrixWorld(true);
  const rows = [], matrix = new THREE.Matrix4(), color = new THREE.Color();
  root.traverseVisible(object => {
    if (!object.isInstancedMesh) return;
    for (let i = 0; i < object.count; i++) {
      object.getMatrixAt(i, matrix); matrix.premultiply(object.matrixWorld);
      object.getColorAt(i, color);
      rows.push([...matrix.elements, ...color.toArray()].map(n => n.toFixed(6)).join(','));
    }
  });
  return rows.sort();
}

test('spatial batches preserve every transformed brick, color and shadow flag', () => {
  const root = new THREE.Group(), source = landscape();
  root.position.set(30, 2, -50); root.rotation.y = .7; root.scale.set(.86, 1, .86);
  source.position.set(4, 1, -8); source.rotation.y = -.2;
  root.add(source);
  const before = instances(root);
  partitionStaticInstances(root);
  assert.deepEqual(instances(root), before);
  assert.ok(root.children.length > 1);
  for (const chunk of root.children) {
    assert.equal(chunk.geometry, source.geometry);
    assert.equal(chunk.material, source.material);
    assert.ok(chunk.castShadow && chunk.receiveShadow);
    // Culling bounds must contain the full bricks, including overhanging corners.
    const matrix = new THREE.Matrix4(), box = new THREE.Box3();
    source.geometry.computeBoundingBox();
    for (let i = 0; i < chunk.count; i++) {
      chunk.getMatrixAt(i, matrix);
      box.copy(source.geometry.boundingBox).applyMatrix4(matrix);
      assert.ok(chunk.boundingBox.containsBox(box));
    }
  }
});

test('a close camera skips distant instances without changing model detail', () => {
  const root = new THREE.Group(); root.add(landscape());
  const batches = partitionStaticInstances(root); root.updateMatrixWorld(true);
  const camera = new THREE.PerspectiveCamera(42, .46, .1, 300);
  camera.position.set(0, 45, 40); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  batches.update(camera);
  const frustum = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const drawn = root.children.filter(mesh => mesh.visible && frustum.intersectsObject(mesh)).reduce((count, mesh) => count + mesh.count, 0);
  assert.ok(drawn > 0 && drawn < 640, `Expected partial visibility, got ${drawn}`);
});

test('overview and close batches switch without duplicate or missing instances', () => {
  const root = new THREE.Group(), source = landscape(); root.add(source);
  const expected = instances(root), batches = partitionStaticInstances(root);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 2000);
  for (const distance of [600, 50, 600, 100, 50, 600]) {
    camera.position.set(0, distance, distance); camera.lookAt(0, 0, 0);
    batches.update(camera);
    assert.deepEqual(instances(root), expected);
    if (distance === 600) assert.equal(root.children.filter(mesh => mesh.visible).length, 1);
  }
});

test('instance merging preserves world positions/colors and independent moving assemblies', () => {
  const root = new THREE.Group(), staticGroup = new THREE.Group(), ride = new THREE.Group();
  staticGroup.position.set(20, 3, -10); root.add(staticGroup, ride); markAnimated(ride);
  const first = landscape(), second = landscape(first.material);
  second.geometry = first.geometry; first.position.x = 8; second.position.x = 40;
  staticGroup.add(first); root.add(second);
  const moving = landscape(first.material); moving.geometry = first.geometry; ride.add(moving);
  const before = instances(root); batchInstances(root);
  assert.deepEqual(instances(root), before);
  assert.equal(moving.parent, ride);
  ride.position.y = 15; root.updateMatrixWorld(true);
  assert.equal(moving.getWorldPosition(new THREE.Vector3()).y, 15);
});

test('mesh batching preserves triangle positions, normals and linear colors', () => {
  const root = new THREE.Group();
  for (const [x,color] of [[0,'#0063bd'],[5,'#ffd500']]) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 4), new THREE.MeshStandardMaterial({color}));
    mesh.position.set(x, 2, 1); mesh.rotation.y = .4; root.add(mesh);
  }
  function triangles() {
    const rows=[];
    for (const mesh of root.children) {
      mesh.updateMatrix();const g=mesh.geometry,p=new THREE.Vector3(),n=new THREE.Vector3(),normal=new THREE.Matrix3().getNormalMatrix(mesh.matrix);
      for(let i=0;i<(g.index?.count??g.attributes.position.count);i++) {
        const v=g.index?g.index.getX(i):i,c=g.getAttribute('color');
        p.fromBufferAttribute(g.attributes.position,v).applyMatrix4(mesh.matrix);n.fromBufferAttribute(g.attributes.normal,v).applyNormalMatrix(normal);
        const color=c?[c.getX(v)*mesh.material.color.r,c.getY(v)*mesh.material.color.g,c.getZ(v)*mesh.material.color.b]:mesh.material.color.toArray();
        rows.push([...p.toArray(),...n.toArray(),...color].map(n=>n.toFixed(5)).join(','));
      }
    }
    return rows.sort();
  }
  const before=triangles();batchStaticMeshes(root);
  assert.equal(root.children.length,1);assert.deepEqual(triangles(),before);
});

test('geometry compaction keeps every nondegenerate triangle and its attributes exactly', () => {
  const original = new THREE.CylinderGeometry(1, 1, 1, 20).toNonIndexed();
  const compact = compactGeometry(original);
  assert.ok(compact.attributes.position.count < original.attributes.position.count);
  for (const name of Object.keys(original.attributes)) {
    const a=original.getAttribute(name),b=compact.getAttribute(name);
    assert.equal(compact.index.count,a.count);
    for(let i=0;i<a.count;i++)for(let j=0;j<a.itemSize;j++)assert.equal(a.getComponent(i,j),b.getComponent(compact.index.getX(i),j));
  }
});

test('adaptive depth resolves thin surfaces in bird view while retaining all visible bounds', () => {
  const bounds=new THREE.Box3(new THREE.Vector3(-250,-3,-340),new THREE.Vector3(250,85,80));
  for(const aspect of [.46,1,2.2]) {
    const camera=new THREE.PerspectiveCamera(42,aspect,.15,3000);
    camera.position.set(100,1700,1200);camera.lookAt(0,0,-130);camera.updateMatrixWorld();
    updateCameraDepth(camera,bounds);assert.ok(camera.near>100);
    const a=new THREE.Vector3(0,.3,-130).project(camera),b=new THREE.Vector3(0,.31,-130).project(camera);
    assert.ok(Math.abs(a.z-b.z)*.5>2/2**24);
    for(const x of [-250,0,250])for(const y of [-3,85])for(const z of [-340,80])assert.ok(new THREE.Vector3(x,y,z).project(camera).z>=-1);
    camera.position.set(0,2,0);updateCameraDepth(camera,bounds);assert.equal(camera.near,.15);
  }
});

test('subpixel detail restores full geometry on approach and remains stable near its threshold', () => {
  const root=new THREE.Group(),full=new THREE.SphereGeometry(1,16,12),reduced=new THREE.SphereGeometry(1,8,6);
  const mesh=new THREE.InstancedMesh(full,new THREE.MeshBasicMaterial(),1);root.add(mesh);
  registerGeometryDetail(mesh,reduced,.05);root.updateMatrixWorld(true);
  const detail=createGeometryDetail(root),camera=new THREE.PerspectiveCamera(42,1,.1,3000);
  camera.position.z=2000;camera.updateMatrixWorld();detail.update(camera,1864);assert.equal(mesh.geometry,reduced);
  camera.position.z=20;camera.updateMatrixWorld();detail.update(camera,1864);assert.equal(mesh.geometry,full);
  camera.position.z=2000;camera.updateMatrixWorld();detail.update(camera,1864);detail.fullQuality();assert.equal(mesh.geometry,full);
  const focalLength=1864*camera.projectionMatrix.elements[5]*.5;
  function atError(error) {
    camera.position.z=mesh.boundingSphere.radius+.05*focalLength/error;
    camera.updateMatrixWorld();detail.update(camera,1864);
  }
  atError(.06);assert.equal(mesh.geometry,reduced);
  for(const error of [.075,.09,.08,.095]) { atError(error);assert.equal(mesh.geometry,reduced); }
  atError(.11);assert.equal(mesh.geometry,full);
  for(const error of [.095,.08,.09,.075]) { atError(error);assert.equal(mesh.geometry,full); }
  atError(.06);assert.equal(mesh.geometry,reduced);
});

test('animated and transparent instance sets keep their original ordering and identity', () => {
  const root = new THREE.Group(), moving = new THREE.Group(), source = landscape();
  markAnimated(moving); moving.add(source); root.add(moving);
  const transparent = landscape(new THREE.MeshStandardMaterial({transparent:true, opacity:.7})); root.add(transparent);
  partitionStaticInstances(root);
  assert.deepEqual(moving.children, [source]);
  assert.equal(root.children[1], transparent);
});

test('frozen static children still follow nested animated assemblies', () => {
  const root = new THREE.Group(), ride = new THREE.Group(), seat = new THREE.Group();
  const passenger = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
  passenger.position.set(1, 2, 3); seat.position.y = 5;
  root.add(ride); ride.add(seat); seat.add(passenger); markAnimated(ride, seat);
  freezeStaticTransforms(root);
  assert.equal(root.matrixAutoUpdate, false); assert.equal(passenger.matrixAutoUpdate, false);
  ride.rotation.y = Math.PI / 2; seat.position.y = 9; root.updateMatrixWorld();
  const position = passenger.getWorldPosition(new THREE.Vector3());
  assert.ok(position.distanceTo(new THREE.Vector3(3, 11, -1)) < 1e-10);
});

test('cell views share instance storage with the complete map',()=>{
  const root=new THREE.Group(),source=landscape();root.add(source);
  partitionStaticInstances(root);
  for(const chunk of root.children) {
    assert.equal(chunk.instanceMatrix.array.buffer,source.instanceMatrix.array.buffer);
    assert.equal(chunk.instanceColor.array.buffer,source.instanceColor.array.buffer);
  }
  assert.equal(root.children.slice(1).reduce((n,c)=>n+c.count,0),source.count);
});

test('wide flat batches reduce distant detail using their actual front boundary',()=>{
  const root=new THREE.Group(),full=new THREE.BoxGeometry(1000,1,1000),reduced=new THREE.BoxGeometry(1000,1,1000);
  const mesh=new THREE.InstancedMesh(full,new THREE.MeshBasicMaterial(),1);root.add(mesh);registerGeometryDetail(mesh,reduced,.01);
  root.updateMatrixWorld(true);
  const detail=createGeometryDetail(root),camera=new THREE.PerspectiveCamera(42,1,.1,3000);
  camera.position.set(0,600,0);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  detail.update(camera,1688);assert.equal(mesh.geometry,reduced);
  camera.position.set(0,30,0);camera.updateMatrixWorld();detail.update(camera,1688);assert.equal(mesh.geometry,full);
});

test('static merging preserves nested transforms, mirrored winding and animated assemblies',()=>{
  const root=new THREE.Group(),ride=new THREE.Group();root.add(ride);markAnimated(ride);
  for(const assembly of [root,ride])for(const x of [0,5,70,75]) {
    const group=new THREE.Group();group.position.set(x,2,1);group.rotation.y=.4;group.scale.set(x===5?-1:1,1.4,.8);assembly.add(group);
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(2,3,4),new THREE.MeshStandardMaterial({color:x%2?'#0063bd':'#ffd500'}));
    mesh.rotation.z=.2;group.add(mesh);
  }
  function sample() {
    root.updateMatrixWorld(true);const vertices=[],winding=[];
    root.traverseVisible(mesh=>{
      if(!mesh.isMesh)return;
      const g=mesh.geometry,normal=new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld),p=new THREE.Vector3(),n=new THREE.Vector3(),triangle=[];
      for(let i=0;i<g.index.count;i++) {
        const v=g.index.getX(i),c=g.getAttribute('color');p.fromBufferAttribute(g.attributes.position,v).applyMatrix4(mesh.matrixWorld);n.fromBufferAttribute(g.attributes.normal,v).applyNormalMatrix(normal);
        const color=c?[c.getX(v)*mesh.material.color.r,c.getY(v)*mesh.material.color.g,c.getZ(v)*mesh.material.color.b]:mesh.material.color.toArray();
        vertices.push([...p.toArray(),...n.toArray(),...color]);triangle.push(p.clone());
        if(triangle.length===3) {
          winding.push(Math.sign(triangle[1].clone().sub(triangle[0]).cross(triangle[2].clone().sub(triangle[0])).dot(n)*Math.sign(mesh.matrixWorld.determinant())));triangle.length=0;
        }
      }
    });return {vertices:vertices.sort(),winding:winding.sort()};
  }
  const before=sample();batchStaticMeshes(root);const after=sample();
  assert.deepEqual(after.winding,before.winding);assert.equal(after.vertices.length,before.vertices.length);
  const remaining=after.vertices.slice();
  for(const vertex of before.vertices) {
    const index=remaining.findIndex(candidate=>candidate.every((value,i)=>Math.abs(value-vertex[i])<1e-5));
    assert.notEqual(index,-1,'Baked Float32 vertex/normal/color must match within 0.00001 units');remaining.splice(index,1);
  }
  const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o);});
  assert.equal(meshes.length,4);assert.equal(new Set(meshes.map(m=>m.material)).size,1);
  assert.equal(ride.children.filter(o=>o.isMesh).length,2);
  const beforeMove=new THREE.Box3().setFromObject(ride);ride.position.y=10;root.updateMatrixWorld(true);
  assert.ok(Math.abs(new THREE.Box3().setFromObject(ride).min.y-beforeMove.min.y-10)<1e-6);
});
