import * as THREE from 'three';
import { CITY_LAYOUT, EAST_DISTRICT_LAYOUT, ninjagoPoint, ninjagoLocal } from './layout';
export type MapPoint=readonly [number,number];

// Both eastern districts use one registration, including their shared south gate.
export const KINGDOM_LAYOUT=EAST_DISTRICT_LAYOUT;
export const kingdomPoint=ninjagoPoint;
export const kingdomLocal=ninjagoLocal;
export function kingdomViewOffset(x:number,y:number,z:number){
  return new THREE.Vector3(x,y,z).multiplyScalar(KINGDOM_LAYOUT.scale/CITY_LAYOUT.scale).applyAxisAngle(new THREE.Vector3(0,1,0),KINGDOM_LAYOUT.yaw-CITY_LAYOUT.yaw);
}

// Pixel coordinates in the user's 1284 × 1088 map crop. Registration uses
// ground contacts at Jay, Kai, the training court, water pavilion and two gates.
// Building roofs and numbered labels are deliberately excluded from the fit.
export function fromReference(u:number,v:number):[number,number]{
  const x=u-590.31743817,z=v-87.57556767,det=2.06994947*1.73592705+.85145732*.96962663;
  return [(1.73592705*x+.85145732*z)/det,(-.96962663*x+2.06994947*z)/det];
}
const path=(points:readonly MapPoint[])=>points.map(([u,v])=>fromReference(u,v));
export const KINGDOM_PLACEMENTS={
  castle:{source:[266,73],at:fromReference(1093,479),yaw:0,scale:1.18},
  little:{source:[174,98],at:fromReference(870,423),yaw:0,scale:.92},
  arena:{source:[165,173],at:fromReference(769,560),yaw:Math.PI/2,scale:.8},
  towers:{source:[215,136],at:fromReference(919,542),yaw:0,scale:.86},
  wizard:{source:[211,221],at:fromReference(840,680),yaw:0,scale:1.1},
  restaurant:{source:[266,165],at:fromReference(1000,611),yaw:0,scale:1},
  duplo:{source:[55,173],at:fromReference(549,491),yaw:.9,scale:.96},
  kiosk:{source:[145,124],at:fromReference(785,454),yaw:Math.PI/2,scale:1},
} satisfies Record<string,{source:MapPoint;at:MapPoint;yaw:number;scale:number}>;
export type KingdomFeature=keyof typeof KINGDOM_PLACEMENTS;
export function featurePoint(key:KingdomFeature,x:number,z:number):[number,number]{
  const p=KINGDOM_PLACEMENTS[key],c=Math.cos(p.yaw),s=Math.sin(p.yaw),dx=(x-p.source[0])*p.scale,dz=(z-p.source[1])*p.scale;
  return [p.at[0]+c*dx+s*dz,p.at[1]-s*dx+c*dz];
}
export function placeFeature(root:THREE.Group,key:KingdomFeature,absolute=false){
  const p=KINGDOM_PLACEMENTS[key],at=absolute?featurePoint(key,0,0):p.at;
  root.position.set(at[0],0,at[1]);root.rotation.y=p.yaw;root.scale.set(p.scale,p.scale,p.scale);
  root.userData.referenceAnchor=p.at;root.userData.layoutFeature=key;
}
export const NINJAGO_SOUTH_APPROACH=[[95,94],[103,107],[107,117],[111,127],...path([[719,425],[723,448]])] as MapPoint[];
export const KINGDOM_ROADS={
  north:{points:path([[719,425],[723,448],[739,485],[783,490],[829,481],[872,463],[920,455],[961,438],[996,441]]),width:8},
  castle:{points:[fromReference(996,441),...[[224,73],[232,73]].map(([x,z])=>featurePoint('castle',x,z))] as MapPoint[],width:6},
  west:{points:path([[643,584],[690,598],[741,621],[784,641],[828,638],[858,623],[895,603],[928,579]]),width:8},
  central:{points:path([[739,485],[715,511],[704,538],[716,575],[773,603],[800,639]]),width:7},
  square:{points:path([[920,455],[963,471],[982,509],[964,547],[928,579]]),width:10},
  restaurant:{points:[...path([[928,579],[916,608],[929,630],[944,650]]),featurePoint('restaurant',252,192)],width:7},
  wizard:{points:path([[828,638],[831,653],[840,656]]),width:7},
  duplo:{points:path([[469,526],[513,547],[553,548],[602,553],[643,584]]),width:10},
  duploEast:{points:path([[723,448],[709,473],[687,508],[680,552],[643,584]]),width:7},
  shops:{points:[fromReference(469,526),...[[62,-50],[66,-44],[66,-35],[67,-24]].map(([x,z])=>kingdomLocal(x,z))],width:7},
  little:{points:[] as MapPoint[],width:3.6},
  entrance:{points:[...[[67,-8],[67,-24],[73,-33]].map(([x,z])=>kingdomLocal(x,z)),...path([[553,548]])],width:9},
};
// The queue follows the relocated ride and joins the street south of its station.
KINGDOM_ROADS.little.points=[fromReference(872,463),...[[194,125],[211,126],[216,117],[216,95],[201,73],[183,73],[172,77],[172,80.8]].map(([x,z])=>featurePoint('little',x,z))];
export const KINGDOM_PLAZA=path([[920,445],[977,426],[1001,438],[1035,485],[1034,523],[1000,558],[978,599],[951,620],[913,613],[889,586],[903,550],[922,503]]);
export const KINGDOM_MOAT=path([[924,440],[930,458],[924,483],[899,512],[876,544],[880,573],[899,608],[935,644],[971,678]]);
export const KINGDOM_LAND=path([[450,501],[462,449],[526,412],[626,377],[727,380],[829,346],[858,257],[939,162],[1048,71],[1139,157],[1192,300],[1280,414],[1280,590],[1209,722],[1045,812],[893,891],[705,969],[551,991],[538,933],[580,847],[637,784],[568,706],[490,645],[424,580]]);
export const createKingdomRoadCurve=(points:readonly MapPoint[])=>{const c=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'catmullrom',.3);c.arcLengthDivisions=900;return c;};
export const createKingdomMoatCurve=()=>createKingdomRoadCurve(KINGDOM_MOAT);
const target=(key:KingdomFeature,y:number)=>{const [x,z]=KINGDOM_PLACEMENTS[key].at;return kingdomPoint(x,y,z);};
export const KINGDOM={center:kingdomPoint(193,3,133),castle:target('castle',9),little:target('little',3),arena:target('arena',3),towers:target('towers',5),wizard:target('wizard',2),restaurant:target('restaurant',4),duplo:target('duplo',2),street:kingdomPoint(194,3,180),dragon:kingdomPoint(196,7,-2)};
