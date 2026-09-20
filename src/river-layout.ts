import * as THREE from 'three';
import { CITY_LAYOUT, heartlakePoint, monkiePoint } from './layout';

export const CREATIVE_WORLD = { x: 0, z: -111, width: 66, depth: 56, height: 18.6 } as const;
const V=(x=0,z=0)=>new THREE.Vector3(x,0,z);
const origin=heartlakePoint(0,0,0);
const fromCreative=(p:THREE.Vector3)=>V(-(p.z+CREATIVE_WORLD.z-origin[2])/CITY_LAYOUT.scale,(p.x+CREATIVE_WORLD.x-origin[0])/CITY_LAYOUT.scale);
const toCreative=(p:THREE.Vector3)=>V(origin[0]+p.z*CITY_LAYOUT.scale-CREATIVE_WORLD.x,origin[2]-p.x*CITY_LAYOUT.scale-CREATIVE_WORLD.z);
const gardenPoints=[fromCreative(V(-73,4)),V(-81,106),V(-66,88),V(-50,76),V(-34,75),V(-26,70),V(-18,70),
  V(-12,77),V(0,80),V(9,86),V(11,99),V(11,118),V(14,135),V(18,150),V(25,160),V(23,174),fromCreative(V(-12,-93))];

export const RIVER_WATER_Y=.185;
export const RIVER_WATER_COLOR='#32a9d3';
export const CLOUD_BASIN_WIDTH=8.4;

/** The narrow boat basin opens into the river just above the waterside shops. */
export function createCloudBasinCurve(){
  const basin=new THREE.CatmullRomCurve3([V(8,-16),V(7,-5),V(2,3),V(-10,7),V(-21,16),V(-27,31)],false,'catmullrom',.32);
  basin.arcLengthDivisions=600;return basin;
}

const monkieOrigin=monkiePoint(0,0,0);
export const monkieToCreative=(p:THREE.Vector3)=>V(monkieOrigin[0]+p.z*CITY_LAYOUT.scale-CREATIVE_WORLD.x,monkieOrigin[2]-p.x*CITY_LAYOUT.scale-CREATIVE_WORLD.z);
export const creativeToMonkie=(p:THREE.Vector3)=>V(-(p.z+CREATIVE_WORLD.z-monkieOrigin[2])/CITY_LAYOUT.scale,(p.x+CREATIVE_WORLD.x-monkieOrigin[0])/CITY_LAYOUT.scale);

/** One waterway bounds the miniature garden and exhibit hall, with no interior water seam. */
export function createCreativeRiverCurve(){
  const river=new THREE.CatmullRomCurve3([
    V(-69,32),...gardenPoints.map(toCreative),
    // A close eastern bank separates Creative World from the Ninjago courtyard.
    // Its former large eastward loop displaced both neighbouring districts.
    V(25,-90),V(54,-94),V(67,-76),V(66,-55),V(61,-35),
    V(59,-15),V(64,2),V(75,14),V(79,28),V(49,47),V(0,44),V(-34,44),
  ],true,'catmullrom',.34);
  river.arcLengthDivisions=2000;return river;
}

export function createHeartlakeRiverCurve(){
  // Sample the shared curve, including the same tangents at both connections.
  const shared=createCreativeRiverCurve(),points=[];
  for(let i=0;i<=600;i++)points.push(fromCreative(shared.getPoint((1+i/600*(gardenPoints.length+1))/shared.points.length)));
  const river=new THREE.CatmullRomCurve3(points,false,'catmullrom',.5);river.arcLengthDivisions=1600;return river;
}
