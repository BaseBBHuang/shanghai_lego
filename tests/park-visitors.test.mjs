import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import {Bricks, getVisitors} from '../src/bricks.ts';
import {createParkVisitors, visitorWorldMatrix} from '../src/park-visitors.ts';
import {createVisitorGeometry, VISITOR_HEIGHT, VISITOR_SCALE} from '../src/visitor-geometry.ts';
import {planVisitorRoute, sampleVisitorRoute} from '../src/visitor-routes.ts';
import {createParkNavigation} from '../src/park-navigation.ts';
import {batchInstances} from '../src/instance-batches.ts';
import {freezeStaticTransforms, markAnimated, partitionStaticInstances} from '../src/scene-performance.ts';
import {packVisitorRoute,unpackVisitorRoute,visitorRouteKey} from '../src/visitor-route-cache.ts';

function uniform(matrix) {
  const axes = [0,1,2].map(i => new THREE.Vector3().setFromMatrixColumn(matrix,i));
  for(const axis of axes) assert.ok(Math.abs(axis.length()-VISITOR_SCALE)<1e-6);
  assert.ok(Math.abs(axes[0].dot(axes[1]))<1e-6);
  assert.ok(Math.abs(axes[0].dot(axes[2]))<1e-6);
  assert.ok(Math.abs(axes[1].dot(axes[2]))<1e-6);
}

test('every world axis matches the entrance scale under nested, nonuniform, rotating districts',()=>{
  const root=new THREE.Group(),district=new THREE.Group(),ride=new THREE.Group();root.add(district);district.add(ride);
  district.position.set(91,.55,-143);district.rotation.y=-.565;district.scale.set(.472,.55,.472);
  ride.position.set(5,6,7);ride.scale.set(.65,1.2,.85);
  const local=new THREE.Matrix4().makeTranslation(3,2,1),matrix=new THREE.Matrix4(),result=new THREE.Matrix4();
  for(const angle of [0,.2,1.1,2.9]) {
    ride.rotation.set(angle,angle*.4,angle*.2);root.updateMatrixWorld(true);
    matrix.multiplyMatrices(ride.matrixWorld,local);visitorWorldMatrix(matrix,result);uniform(result);
    assert.ok(new THREE.Vector3().setFromMatrixPosition(matrix).distanceTo(new THREE.Vector3().setFromMatrixPosition(result))<1e-9);
  }
  const model=createVisitorGeometry();model.geometry.computeBoundingBox();
  assert.ok(Math.abs(model.geometry.boundingBox.getSize(new THREE.Vector3()).y*VISITOR_SCALE-VISITOR_HEIGHT)<1e-6);
});

test('visitor declarations preserve placement, not district size, and are isolated per park',()=>{
  const root=new THREE.Group(),b=new Bricks(root),other=new THREE.Group();
  b.at(5,2,8,.4,.3).visitor(1,0,0,'#cc3344');b.finish();
  assert.equal(getVisitors(root).length,1);assert.equal(getVisitors(other).length,0);
  assert.equal(root.children.length,0,'No static ghost bodies remain in the scenery batches');
  const p=new THREE.Vector3().setFromMatrixPosition(getVisitors(root)[0].matrix);
  assert.ok(Math.abs(p.x-(5+Math.cos(.4)*.3))<1e-9);
});

test('routes stop before obstacles, drops and unpaved surfaces, and animate without more queries',()=>{
  let queries=0;
  const surface={visitorHeightAt(x,z){queries++;return Math.abs(x)<1.1&&Math.abs(z)<6 ? .6 : null;}};
  const route=planVisitorRoute(new THREE.Vector3(0,.6,0),0,3,surface);assert.ok(route);
  const calls=queries,pose={position:new THREE.Vector3(),yaw:0,swing:0};
  let distance=0,last=new THREE.Vector3();
  for(let i=0;i<1000;i++) {
    sampleVisitorRoute(route,i/30,pose);
    assert.ok(Math.abs(pose.position.x)<.78 && Math.abs(pose.position.z)<5.68);
    assert.ok(pose.position.y>=.6&&pose.position.y<.8);
    if(i) {assert.ok(last.distanceTo(pose.position)<.09,'No teleport at turn or loop seam');distance+=last.distanceTo(pose.position);}
    last.copy(pose.position);
  }
  assert.ok(distance>10);assert.equal(queries,calls);
  assert.equal(planVisitorRoute(new THREE.Vector3(0,.6,0),0,0,{visitorHeightAt(){return null;}}),null);
});

test('NPC routes require real paving and cannot walk on water, lawns or the ground fallback',()=>{
  const root=new THREE.Group();
  function slab(name,color,y,w,d,x=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.1,d),new THREE.MeshBasicMaterial({color}));m.name=name;m.position.set(x,y-.05,0);root.add(m);}
  slab('Cream promenade','#fff3cc',.6,4,18);
  slab('Swimming pool','#38bcd6',.62,4,5);
  slab('Grass lawn','#80bb45',.6,5,18,6);
  slab('Pedestrian bridge','#f0cf9c',1,1.8,8);
  const surface=createParkNavigation(root,{minX:-20,maxX:20,minZ:-20,maxZ:20});
  assert.equal(surface.visitorHeightAt(1.5,0,.6),null);
  assert.ok(Math.abs(surface.visitorHeightAt(0,0,.6)-1)<1e-6,'Bridge above water remains walkable');
  assert.equal(surface.visitorHeightAt(6,0,.6),null);
  assert.equal(surface.visitorHeightAt(-8,0,.6),null);
  assert.ok(Math.abs(surface.visitorHeightAt(0,7,.6)-.6)<1e-6);
});

test('walking instances survive optimizers and riders remain attached at uniform scale',async()=>{
  const root=new THREE.Group(),district=new THREE.Group(),ride=new THREE.Group();root.add(district);district.add(ride);
  district.scale.set(.472,.55,.472);district.rotation.y=.6;ride.position.set(3,2,4);markAnimated(ride);
  new Bricks(root).visitor(0,.6,0,'#dd3333');
  new Bricks(ride).visitor(1,.5,0,'#3377cc');
  let queries=0;
  const crowd=await createParkVisitors(root,{visitorHeightAt(){queries++;return .6;}});
  const before=queries;assert.deepEqual(crowd.stats,{total:2,walking:1,seated:1,batches:2});
  batchInstances(root);partitionStaticInstances(root);freezeStaticTransforms(root);
  const meshes=[];root.traverse(o=>{if(o.userData.visitorCount)meshes.push(o);});assert.equal(meshes.length,2);
  const walker=meshes.find(m=>m.userData.visitorMode==='walking'),rider=meshes.find(m=>m.userData.visitorMode==='seated');
  const first=new THREE.Matrix4(),matrix=new THREE.Matrix4(),world=new THREE.Matrix4();walker.getMatrixAt(0,first);
  let position;crowd.forEachWalker(p=>position=p.clone());const initialPosition=position.clone(),bufferVersion=walker.instanceMatrix.version;
  for(const t of [1000,8300,17000,210]) {
    ride.rotation.set(t*.0004,t*.001,0);crowd.update(t);root.updateMatrixWorld(true);
    for(const mesh of meshes) {mesh.getMatrixAt(0,matrix);world.multiplyMatrices(mesh.matrixWorld,matrix);uniform(world);}
    rider.getMatrixAt(0,matrix);world.multiplyMatrices(rider.matrixWorld,matrix);
    const expected=new THREE.Vector3(1,.5,0).applyMatrix4(ride.matrixWorld);
    assert.ok(expected.distanceTo(new THREE.Vector3().setFromMatrixPosition(world))<1e-6);
    assert.equal(rider.geometry.getAttribute('visitorPath').getY(0),0);
  }
  crowd.forEachWalker(p=>position.copy(p));assert.ok(position.distanceTo(initialPosition)>.01);
  walker.getMatrixAt(0,matrix);assert.ok(matrix.equals(first));assert.equal(walker.instanceMatrix.version,bufferVersion,'GPU routes do not upload instance data each frame');assert.equal(queries,before);
  crowd.setWalking(false);const stopped=position.clone();crowd.update(64000);crowd.forEachWalker(p=>position.copy(p));assert.ok(position.equals(stopped));
});

test('baked routes preserve every ground sample and animation pose',()=>{
  const origin=new THREE.Vector3(1,.7,2),surface={visitorHeightAt(x,z){return .7+(z-2)*.02;}};
  const route=planVisitorRoute(origin,.3,8,surface);assert.ok(route);
  const key=visitorRouteKey(new THREE.Matrix4().makeTranslation(1,.7,2),8),record=packVisitorRoute(key,route);
  const restored=unpackVisitorRoute(JSON.parse(JSON.stringify(record)),key);assert.ok(restored);
  assert.equal(restored.points.length,route.points.length);
  route.points.forEach((p,i)=>assert.ok(p.distanceTo(restored.points[i])<1e-12));
  const a={position:new THREE.Vector3(),yaw:0,swing:0},b={position:new THREE.Vector3(),yaw:0,swing:0};
  for(const t of [0,1.7,23.6,93.8]){sampleVisitorRoute(route,t,a);sampleVisitorRoute(restored,t,b);assert.ok(a.position.distanceTo(b.position)<1e-12);assert.equal(a.yaw,b.yaw);}
  assert.equal(unpackVisitorRoute(record,'moved visitor'),null);
});

test('cached visitor loading never invokes collision searches, including stale entries',async()=>{
  const root=new THREE.Group();new Bricks(root).visitor(0,.6,0,'#dd3333');root.updateMatrixWorld(true);
  const matrix=new THREE.Matrix4().makeTranslation(0,.6,0),key=visitorRouteKey(matrix,0);
  const route=planVisitorRoute(new THREE.Vector3(0,.6,0),0,0,{visitorHeightAt(){return .6;}});
  const surface={visitorHeightAt(){throw new Error('Phone must never compute pre-baked routes');}};
  const visitors=await createParkVisitors(root,surface,async()=>{},[packVisitorRoute(key,route)]);
  assert.equal(visitors.stats.walking,1);
  const other=new THREE.Group();new Bricks(other).visitor(5,.6,0,'#dd3333');
  const stale=await createParkVisitors(other,surface,async()=>{},[packVisitorRoute(key,route)]);
  assert.equal(stale.stats.walking,0,'Stale routes must not send a visitor through a changed building');
});

test('only 100 visitors walk, spread across the park, while the rest stand on safe paving',async()=>{
  async function fixture() {
    const root=new THREE.Group(),b=new Bricks(root),records=[];
    for(let i=0;i<130;i++) {
      // A dense entrance followed by ten distant areas: traversal order must
      // not spend the whole walking budget on the entrance.
      const x=i<120 ? i*.1 : (i-119)*1000;
      b.visitor(x,.6,0,'#dd3333');
      const matrix=getVisitors(root).at(-1).matrix;
      records.push(packVisitorRoute(visitorRouteKey(matrix,i),{
        points:Array.from({length:8},(_,j)=>new THREE.Vector3(x+.5,.6,j*.22)),
        length:7*.22,yaw:0,travel:2,phase:i,
      }));
    }
    b.visitor(-5,.6,0,'#3377cc',0,'seated');
    const crowd=await createParkVisitors(root,{visitorHeightAt(){throw new Error('Cached routes only');}},async()=>{},records);
    const meshes=[];root.traverse(o=>{if(o.userData.visitorCount)meshes.push(o);});
    const walking=meshes.filter(m=>m.userData.visitorMode==='walking');
    const idle=meshes.filter(m=>m.userData.visitorMode==='idle');
    assert.equal(crowd.stats.total,131);assert.equal(crowd.stats.walking,100);assert.equal(crowd.stats.seated,1);
    assert.equal(idle.reduce((n,m)=>n+m.count,0),30,'No visitors disappear when animation is capped');
    const matrix=new THREE.Matrix4(),selected=[];
    for(const m of walking)for(let i=0;i<m.count;i++){m.getMatrixAt(i,matrix);selected.push(matrix.elements[12]);}
    for(let area=1;area<=10;area++)assert.ok(selected.includes(area*1000+.5),'Every distant area retains a walker');
    for(const m of idle) {
      assert.ok(!m.userData.animated,'Idle visitors use cached static shadows');
      const version=m.instanceMatrix.version,before=Array.from(m.instanceMatrix.array);
      for(let i=0;i<m.count;i++) {
        m.getMatrixAt(i,matrix);uniform(matrix);
        assert.ok(Math.abs(matrix.elements[13]-.6)<1e-6);
        assert.ok(matrix.elements[12]>=.5,'Standing visitors keep their corrected safe route start');
        assert.equal(m.geometry.getAttribute('visitorPath').getY(i),0,'Idle visitors bypass GPU walking');
      }
      crowd.update(23000);assert.equal(m.instanceMatrix.version,version);
      assert.deepEqual(Array.from(m.instanceMatrix.array),before);
    }
    assert.equal(crowd.exportRoutes().filter(r=>r.route).length,130,'Route baking retains all safe candidates');
    return selected.sort((a,b)=>a-b);
  }
  assert.deepEqual(await fixture(),await fixture(),'The same visitors walk on every load');
});
