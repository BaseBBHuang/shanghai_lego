import * as THREE from 'three';
import { CITY_LAYOUT, heartlakePoint } from './layout';

export const CREATIVE_WORLD = { x: 0, z: -111, width: 66, depth: 56, height: 18.6 } as const;
const V=(x=0,z=0)=>new THREE.Vector3(x,0,z);
const origin=heartlakePoint(0,0,0);
const fromCreative=(p:THREE.Vector3)=>V(-(p.z+CREATIVE_WORLD.z-origin[2])/CITY_LAYOUT.scale,(p.x+CREATIVE_WORLD.x-origin[0])/CITY_LAYOUT.scale);
const toCreative=(p:THREE.Vector3)=>V(origin[0]+p.z*CITY_LAYOUT.scale-CREATIVE_WORLD.x,origin[2]-p.x*CITY_LAYOUT.scale-CREATIVE_WORLD.z);
const gardenPoints=[fromCreative(V(-73,4)),V(-81,106),V(-66,88),V(-50,76),V(-34,75),V(-26,70),V(-18,70),
  V(-12,77),V(0,80),V(9,86),V(12,99),V(12,116),V(12,132),fromCreative(V(-53,-89))];

/** One waterway bounds the miniature garden and exhibit hall, with no interior water seam. */
export function createCreativeRiverCurve(){
  const river=new THREE.CatmullRomCurve3([
    V(-69,32),...gardenPoints.map(toCreative),V(-22,-78),V(25,-76),V(64,-58),V(74,-29),V(80,3),V(81,30),V(49,47),V(0,44),V(-34,44),
  ],true,'catmullrom',.34);
  river.arcLengthDivisions=2000;return river;
}

export function createHeartlakeRiverCurve(){
  // Sample the shared curve, including the same tangents at both connections.
  const shared=createCreativeRiverCurve(),points=[];
  for(let i=0;i<=600;i++)points.push(fromCreative(shared.getPoint((1+i/600*(gardenPoints.length+1))/shared.points.length)));
  const river=new THREE.CatmullRomCurve3(points,false,'catmullrom',.5);river.arcLengthDivisions=1600;return river;
}
