import assert from 'node:assert/strict';
import test from 'node:test';
import {indexPoints} from '../src/spatial-points.ts';

test('indexed road clearance equals a full sample scan, including repeated samples',()=>{
  const points=Array.from({length:2200},(_,i)=>({x:Math.sin(i*.032)*85,z:Math.cos(i*.017)*120}));
  points.push(...points.slice(0,40));
  const original=points.map(p=>({...p})),index=indexPoints(points);
  for(let i=0;i<600;i++) {
    const x=Math.sin(i*1.7)*150,z=Math.cos(i*.9)*180;
    const expected=Math.min(...points.map(p=>Math.hypot(p.x-x,p.z-z)));
    assert.ok(Math.abs(index.distance(x,z)-expected)<1e-12);
    for(const threshold of [1.2,3,6,12])assert.equal(index.distance(x,z)<threshold,expected<threshold);
  }
  assert.deepEqual(points,original);
  for(const p of points.slice(0,40))assert.equal(index.distance(p.x,p.z),0);
  assert.equal(indexPoints([]).distance(0,0),Infinity);
});
