import * as THREE from 'three';
import polygonClipping, { type MultiPolygon, type Pair, type Polygon } from 'polygon-clipping';
import { CITY_LAYOUT } from './layout';
import { frontLakeWidening } from './lakefront';
import { CLOUD_BASIN_WIDTH, createCloudBasinCurve, createCreativeRiverCurve, creativeToMonkie, monkieToCreative } from './river-layout';

const surfaces=new Map<number,MultiPolygon>();

/** Union the inlet and the complete river before triangulating, so their mouth has no cap or overlapping water. */
export function connectedRiverPolygons(padding=0):MultiPolygon{
  const cached=surfaces.get(padding);if(cached)return cached;
  const river=createCreativeRiverCurve(),outer:Pair[]=[],inner:Pair[]=[];
  for(let i=0;i<1200;i++){
    const u=i/1200,p=river.getPointAt(u),t=river.getTangentAt(u),halfWidth=4.4+padding;
    outer.push([p.x+t.z*(halfWidth+frontLakeWidening(p.x,p.z)),p.z-t.x*(halfWidth+frontLakeWidening(p.x,p.z))]);
    inner.push([p.x-t.z*halfWidth,p.z+t.x*halfWidth]);
  }
  outer.push(outer[0]);inner.push(inner[0]);
  const basin=createCloudBasinCurve(),inlet:Pair[]=[];
  for(const side of [-1,1])for(let i=0;i<=160;i++){
    const u=side<0?i/160:1-i/160,p=basin.getPointAt(u),t=basin.getTangentAt(u),d=side*(CLOUD_BASIN_WIDTH/2+padding/CITY_LAYOUT.scale);
    const q=monkieToCreative(new THREE.Vector3(p.x+t.z*d,0,p.z-t.x*d));inlet.push([q.x,q.z]);
  }
  inlet.push(inlet[0]);
  const merged=polygonClipping.union([outer,inner],[inlet]);surfaces.set(padding,merged);return merged;
}

export function riverPolygonsInMonkie(padding=0):MultiPolygon{
  return connectedRiverPolygons(padding).map(polygon=>polygon.map(ring=>ring.map(([x,z])=>{
    const p=creativeToMonkie(new THREE.Vector3(x,0,z));return [p.x,p.z] as Pair;
  })));
}

export function polygonShapes(polygons:MultiPolygon):THREE.Shape[]{
  return polygons.map(([outline,...holes])=>{
    const points=(ring:Pair[])=>ring.map(([x,z])=>new THREE.Vector2(x,-z));
    const shape=new THREE.Shape(points(outline));shape.holes=holes.map(ring=>new THREE.Path(points(ring)));return shape;
  });
}

export function monkieLandShapes(outline:readonly (readonly [number,number])[]):THREE.Shape[]{
  const land:Polygon=[outline.map(([x,z])=>[x,z] as Pair)];
  return polygonShapes(polygonClipping.difference(land,riverPolygonsInMonkie(1.3)));
}
