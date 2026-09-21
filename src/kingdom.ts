import { finishWork, buildSection } from './loading-work';
import { markAnimated } from './scene-performance';
import { indexPoints } from './spatial-points';
import * as THREE from 'three';
import polygonClipping,{type Polygon,type Pair} from 'polygon-clipping';
import { Bricks } from './bricks';
import { monkiePoint } from './layout';
import { polygonShapes,riverPolygonsInMonkie } from './river-surface';
import { K,V,kingdomAssembly,type Point } from './kingdom-builders';
import { prepareKingdomRides,addDragonFigure } from './kingdom-rides';

import { KINGDOM_LAYOUT,kingdomLocal,KINGDOM_ROADS,KINGDOM_PLACEMENTS,KINGDOM_PLAZA,KINGDOM_LAND,createKingdomRoadCurve,createKingdomMoatCurve,placeFeature,fromReference } from './kingdom-layout';
export { KINGDOM,KINGDOM_ROADS,createKingdomRoadCurve,createKingdomMoatCurve } from './kingdom-layout';

export function createKingdom() { return finishWork(prepareKingdom()); }

export function* prepareKingdom(){
  yield 0;
  const a=kingdomAssembly('LEGO Castle kingdom reference district'),{root:world,b,slab,mesh,roof,tower,wall,house,flag,sign,tree,person,bench,lamp}=a;
  yield 0.00543478;
  world.position.set(...KINGDOM_LAYOUT.origin);yield 0.01086957;
  world.rotation.y=KINGDOM_LAYOUT.yaw;yield 0.01630435;
  world.scale.set(KINGDOM_LAYOUT.scale,KINGDOM_LAYOUT.heightScale,KINGDOM_LAYOUT.scale);
  yield 0.02173913;
  const updates:((t:number)=>void)[]=[];
  yield 0.02717391;
  const moat=createKingdomMoatCurve(),moatSamples=moat.getSpacedPoints(650),moatRing:Point[]=[];
  yield 0.0326087;
  for(const side of [-1,1]){yield 0.0326087;for(let i=0;i<=300;i++){const u=side<0?i/300:1-i/300,p=moat.getPointAt(u),t=moat.getTangentAt(u);moatRing.push([p.x+t.z*side*2,p.z-t.x*side*2]);}}
  yield 0.03804348;
  const moatPolygon:Polygon=[moatRing.map(([x,z])=>[x,z])];
  yield 0.04347826;
  const waterPoints=indexPoints(moatSamples);
  yield 0.04891304;
  const waterDistance=(x:number,z:number)=>waterPoints.distance(x,z);
  yield 0.05434783;
  const bridgeHeight=(x:number,z:number)=>.32+1.35*(1-THREE.MathUtils.smoothstep(waterDistance(x,z),5.5,13));
  yield 0.05978261;
  const river=riverPolygonsInMonkie(1.3).map(p=>p.map(r=>r.map(([x,z])=>{const [wx,,wz]=monkiePoint(x,0,z);return kingdomLocal(wx,wz) as Pair;})));
  // The existing river bank clips the added landscape instead of being buried under it.
  yield 0.06521739;
  const land:Polygon=[KINGDOM_LAND.map(([x,z])=>[x,z])];
  yield 0.07065217;
  const landGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference(land,river)),{depth:.09,bevelEnabled:false});yield 0.07608696;
  landGeometry.rotateX(-Math.PI/2);yield 0.08152174;
  mesh('Kingdom continuous landscaped ground',landGeometry,'#82b456').position.y=.015;
  yield 0.08695652;
  for(const name of ['entrance'] as const){yield 0.08695652;
    const {points,width}=KINGDOM_ROADS[name],curve=createKingdomRoadCurve(points),ring:Pair[]=[];
    for(const side of [-1,1])for(let i=0;i<=200;i++){const u=side<0?i/200:1-i/200,p=curve.getPointAt(u),t=curve.getTangentAt(u);ring.push([p.x+t.z*side*(width/2+3),p.z-t.x*side*(width/2+3)]);}
    const geometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference([ring],river,land)),{depth:.09,bevelEnabled:false});geometry.rotateX(-Math.PI/2);mesh(`Kingdom ${name} approach green verge`,geometry,'#82b456').position.y=.015;
  }
  yield 0.0923913;
  const roadPolygons:Polygon[]=[],roadSamples:{points:THREE.Vector3[];width:number}[]=[];
  yield 0.09782609;
  for(const {points,width}of Object.values(KINGDOM_ROADS)){yield 0.09782609;
    const c=createKingdomRoadCurve(points),ring:Pair[]=[];for(const side of [-1,1])for(let i=0;i<=200;i++){const u=side<0?i/200:1-i/200,p=c.getPointAt(u),t=c.getTangentAt(u);ring.push([p.x+t.z*side*width/2,p.z-t.x*side*width/2]);}roadPolygons.push([ring]);roadSamples.push({points:c.getSpacedPoints(230),width});
  }
  yield 0.10326087;
  roadPolygons.push([KINGDOM_PLAZA]);
  yield 0.10869565;
  const roadIndices=roadSamples.map(r=>({index:indexPoints(r.points),width:r.width}));
  yield 0.11413043;
  const streetGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference(polygonClipping.union(roadPolygons[0],...roadPolygons.slice(1)),river,moatPolygon)),{depth:.13,bevelEnabled:false});yield 0.11956522;
  streetGeometry.rotateX(-Math.PI/2);
  yield 0.125;
  const streets=mesh('Kingdom connected pedestrian streets',streetGeometry,K.cream);yield 0.13043478;
  streets.position.y=.19;
  // The channel remains exposed through the plaza. Graded decks carry each street across it.
  yield 0.13586957;
  const bridgeVertices:number[]=[];
  yield 0.14130435;
  for(const [name,{points,width}]of Object.entries(KINGDOM_ROADS)){yield 0.14130435;
    const curve=createKingdomRoadCurve(points),count=Math.ceil(curve.getLength()*2);
    const edge=(u:number)=>{const p=curve.getPointAt(u),t=curve.getTangentAt(u);return [-1,1].map(side=>{const x=p.x+t.z*side*width/2,z=p.z-t.x*side*width/2,entryHeight=name==='wizard'?.32+(.52*KINGDOM_PLACEMENTS.wizard.scale-.32)*THREE.MathUtils.smoothstep(u,0,.3):.32;return V(x,Math.max(bridgeHeight(x,z),entryHeight),z);});};
    for(let i=0;i<count;i++){const p=curve.getPointAt((i+.5)/count);if(name!=='wizard'&&waterDistance(p.x,p.z)>14+width/2)continue;const [a,b]=edge(i/count),[c,d]=edge((i+1)/count);bridgeVertices.push(...a.toArray(),...b.toArray(),...d.toArray(),...a.toArray(),...d.toArray(),...c.toArray());}
  }
  yield 0.14673913;
  const bridgeGeometry=new THREE.BufferGeometry();yield 0.15217391;
  bridgeGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bridgeVertices,3));yield 0.1576087;
  bridgeGeometry.computeVertexNormals();yield 0.16304348;
  mesh('Kingdom graded canal crossings',bridgeGeometry,K.cream);
  // A short level-ended ramp meets the north platform without cutting across either rail.
  yield 0.16847826;
  const queue=createKingdomRoadCurve(KINGDOM_ROADS.little.points),rampVertices:number[]=[];
  yield 0.17391304;
  const section=(u:number)=>{const p=queue.getPointAt(u),t=queue.getTangentAt(u);return [-1,1].map(side=>{const x=p.x+t.z*side*1.8,z=p.z-t.x*side*1.8;return V(x,Math.max(bridgeHeight(x,z),.32+1.7612*THREE.MathUtils.smoothstep(u,.9,.985)),z);});};
  yield 0.17934783;
  for(let i=0;i<240;i++){yield 0.17934783;const [a,b]=section(i/240),[c,d]=section((i+1)/240);rampVertices.push(...a.toArray(),...b.toArray(),...d.toArray(),...a.toArray(),...d.toArray(),...c.toArray());}
  yield 0.18478261;
  const rampGeometry=new THREE.BufferGeometry();yield 0.19021739;
  rampGeometry.setAttribute('position',new THREE.Float32BufferAttribute(rampVertices,3));yield 0.19565217;
  rampGeometry.computeVertexNormals();yield 0.20108696;
  mesh('Little dragon queue approach',rampGeometry,K.cream);
  // Subtle staggered stone pavers share one texture throughout the street junctions.
  yield 0.20652174;
  const canvas=document.createElement('canvas');yield 0.21195652;
  canvas.width=canvas.height=256;yield 0.2173913;
  const ctx=canvas.getContext('2d')!;yield 0.22282609;
  ctx.fillStyle=K.cream;yield 0.22826087;
  ctx.fillRect(0,0,256,256);
  yield 0.23369565;
  for(let row=0;row<4;row++){yield 0.23369565;for(let col=0;col<4;col++){ctx.fillStyle=(row+col*3)%5===0?'#e2dfc8':'#f7efd8';ctx.fillRect(col*64+2,row*64+2,60,60);}}
  yield 0.23913043;
  const texture=new THREE.CanvasTexture(canvas);yield 0.24456522;
  texture.colorSpace=THREE.SRGBColorSpace;yield 0.25;
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;yield 0.25543478;
  texture.anisotropy=8;
  yield 0.26086957;
  const positions=streetGeometry.getAttribute('position'),uv:number[]=[];yield 0.26630435;
  for(let i=0;i<positions.count;i++){yield 0.26630435;uv.push(positions.getX(i)/12,positions.getZ(i)/12);yield 0.27173913;
  }streetGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));yield 0.27717391;
  streets.material=new THREE.MeshStandardMaterial({map:texture,roughness:.85});
  // A narrow decorative moat threads both gate bridges, beside the tournament garden.
  yield 0.2826087;
  slab('Castle blue moat',moatRing,.12,.07,K.water);
  yield 0.28804348;
  for(let i=0;i<400;i++){yield 0.28804348;const u=i/399,p=moat.getPointAt(u),t=moat.getTangentAt(u);if(roadIndices.some(r=>r.index.distance(p.x,p.z)<r.width/2+3))continue;for(const side of [-1,1]){const q=b.at(p.x+t.z*side*2.25,.19,p.z-t.x*side*2.25,Math.atan2(t.x,t.z));q.box(0,0,0,.42,.35,moat.getLength()/399+.06,K.light);}}
  // Gatehouses: two blue pointed towers and an open span over the walking route.
  function gateBridge(name:string,x:number,z:number,yaw:number){
    const g=kingdomAssembly(name);g.root.position.set(x,0,z);g.root.rotation.y=yaw;world.add(g.root);
    for(const side of [-1,1])g.tower(side*7.8,0,1.8,10,true);
    g.b.box(0,7.7,0,15,2.2,1.7,K.stone);g.b.box(0,9.9,0,16,.28,2,K.blue);
    for(let px=-7;px<=7;px+=1.3){g.b.box(px,10.2,0,.7,.65,1.8,K.light);g.b.box(px,8.2,.89,.72,.9,.08,K.blue);}
    for(const side of [-1,1])g.b.box(side*5.9,.32,0,1.1,7.4,1.8,K.stone);
    g.b.finish();
  }
  function gateOnRoad(name:string,points:Point[],u:number,v:number){
    const curve=createKingdomRoadCurve(points),[x,z]=fromReference(u,v);let nearest=0,distance=Infinity;
    for(let i=0;i<=1000;i++){const p=curve.getPointAt(i/1000),d=Math.hypot(p.x-x,p.z-z);if(d<distance){distance=d;nearest=i/1000;}}
    const p=curve.getPointAt(nearest),t=curve.getTangentAt(nearest);gateBridge(name,p.x,p.z,Math.atan2(t.x,t.z));
  }
  yield 0.29347826;
  gateOnRoad('Kingdom western blue tower bridge',KINGDOM_ROADS.west.points,895,603);yield 0.29891304;
  gateOnRoad('Kingdom eastern blue tower bridge',KINGDOM_ROADS.north.points,930,452);
  // The castle has a low rectangular block, crenellated terraces and a taller rear keep.
  yield 0.30434783;
  const castle=kingdomAssembly('Blue spire LEGO castle');yield 0.30978261;
  placeFeature(castle.root,'castle');yield 0.31521739;
  world.add(castle.root);
  yield 0.32065217;
  const cb=castle.b;
  yield 0.32608696;
  cb.box(0,.12,0,63,.2,48,'#6e9b56');
  yield 0.33152174;
  for(const side of [-1,1]){yield 0.33152174;cb.box(0,.32,side*12,55,13.2,17,K.stone);}
  yield 0.33695652;
  cb.box(16,.32,0,23,13.2,7,K.stone);yield 0.3423913;
  cb.box(-11.5,7.8,0,32,5.72,7,K.stone);yield 0.34782609;
  cb.box(-11.5,.32,0,32,.13,7,K.cream);yield 0.35326087;
  cb.box(0,13.52,0,55.4,.35,41.4,K.light);
  // Open west entrance leaves an actual passage through the gateway extension.
  yield 0.35869565;
  for(const side of [-1,1]){yield 0.35869565;castle.wall(-31,side*10,6,12,15.5);castle.tower(-34,side*8,2.4,19,false);}
  yield 0.36413043;
  cb.box(-31,11.8,0,6,4,10,K.stone);yield 0.36956522;
  cb.box(-32,.19,0,12,.13,6.5,K.brown);
  yield 0.375;
  for(let xx=-27;xx<=27;xx+=1.6){yield 0.375;for(const side of [-1,1])cb.box(xx,13.87,side*20.5,1,1.15,.9,K.light);}
  yield 0.38043478;
  for(let zz=-19;zz<=19;zz+=1.6){yield 0.38043478;for(const side of [-1,1])cb.box(side*27.5,13.87,zz,.9,1.15,1,K.light);}
  yield 0.38586957;
  for(const side of [-1,1]){yield 0.38586957;for(let row=0;row<17;row++)for(let col=0;col<36;col++){if((row*3+col)%6===0)cb.box(-26.5+col*1.5+(row%2)*.2,.5+row*.72,side*20.54,1.1,.46,.09,K.shade);}}
  yield 0.39130435;
  for(const side of [-1,1]){yield 0.39130435;for(let x=-22;x<=22;x+=6)for(const y of [3.2,8.2])castle.arch('Castle recessed arched window',x,y,side*20.56,.8,1.8,side<0?Math.PI:0);}
  yield 0.39673913;
  for(const [x,z,h,r]of[[-27,-20,20,3],[27,-20,24,3],[-27,20,17,3],[27,20,19,3],[-10,-9,28,3],[8,-11,35,3.5],[19,-7,25,2.5]]){yield 0.39673913;castle.tower(x,z,r,h,true);}
  yield 0.40217391;
  cb.box(1,13.9,-10,28,10,16,K.stone);yield 0.4076087;
  cb.box(1,23.9,-10,28.4,.3,16.4,K.light);
  yield 0.41304348;
  for(const side of [-1,1]){yield 0.41304348;for(let x=-10;x<=12;x+=4.5){castle.arch('Castle keep arched window',x,17.1,-10+side*8.04,.85,2.3,side<0?Math.PI:0);for(let row=0;row<10;row++)if((row+Math.round(x*2))%3===0)cb.box(x,14.4+row*.84,-10+side*8.04,1.4,.48,.08,K.shade);}}
  yield 0.41847826;
  for(let x=-12;x<15;x+=1.7){yield 0.41847826;for(const side of [-1,1])cb.box(x,24.2,-10+side*8,.9,1,1,K.light);}
  yield 0.42391304;
  cb.box(16,13.9,7,8,3.5,7,K.stone);yield 0.42934783;
  cb.box(16,17.4,7,8.5,.4,7.5,K.light);yield 0.43478261;
  cb.box(16,17.8,7,6.5,.05,5.5,K.shade);
  yield 0.44021739;
  addDragonFigure(cb.at(-2,15,12,-.4),1.6,true);
  yield 0.44565217;
  for(let x=-23;x<=23;x+=2){yield 0.44565217;for(let z=-17;z<=17;z+=2){if(z<0&&x>-15&&x<16)continue;cb.at(x,13.87,z,0,.38).stud(0,0,0,K.light);}}
  yield 0.45108696;
  for(const z of [-15,15]){yield 0.45108696;const aw=cb.at(-29,0,z,Math.PI/2);castle.roof(aw,9,6,5.6,1.5,K.red);for(let i=0;i<8;i++)aw.box(-4+i,4.9,3.1,.9,.6,.12,i%2?K.red:K.gold);}
  yield 0.45652174;
  castle.sign('飞龙过山车',-34.2,10,0,12,1.6,-Math.PI/2);yield 0.46195652;
  cb.finish();
  // Red and blue roofed service houses stand between the castle and the small coaster.
  yield 0.4673913;
  house('Dragon red roof shop',...fromReference(939,381),14,10,4.2,K.red);yield 0.47282609;
  house('Dragon blue roof station',...fromReference(969,395),16,12,5,K.blue);
  // Royal arena: long brown hall, crossing front wing, small projecting entrance.
  yield 0.47826087;
  const arena=kingdomAssembly('Royal arena timber building');yield 0.48369565;
  placeFeature(arena.root,'arena',true);yield 0.48913043;
  world.add(arena.root);
  yield 0.49456522;
  arena.house('Royal arena long timber hall',165,163,34,13,5.6,K.brown,Math.PI/2);
  yield 0.5;
  arena.house('Royal arena cross wing',165,182,26,11,5.8,K.brown);yield 0.50543478;
  arena.house('Royal arena entrance porch',166,190,7,7,3.8,K.brown);yield 0.51086957;
  arena.sign('皇家竞技场',166,4,194,7,1.1,0,K.red);
  yield 0.51630435;
  arena.b.finish();
  yield 0.52173913;
  const kioskGroup=kingdomAssembly('Kingdom dark roof kiosk');yield 0.52717391;
  placeFeature(kioskGroup.root,'kiosk',true);yield 0.5326087;
  world.add(kioskGroup.root);yield 0.53804348;
  const kb=kioskGroup.b,kiosk=kb.at(145,.32,124);yield 0.54347826;
  kiosk.box(0,0,0,18,4,13,K.cream);yield 0.54891304;
  for(let i=0;i<8;i++){yield 0.54891304;kiosk.box(0,4+i*.22,0,20-i*1.2,.25,15-i*1.2,K.black);yield 0.55434783;
  }kiosk.box(0,5.78,0,10.4,.13,5.4,'#a4a286');
  yield 0.55978261;
  for(let x=-8;x<=8;x+=3.2){yield 0.55978261;kiosk.box(x,0,6.58,.18,4,.13,K.brown);kiosk.box(x+1.2,1,6.6,1.7,2,.12,'#89998a');}
  yield 0.56521739;
  for(let i=0;i<9;i++){yield 0.56521739;kb.box(137+i,3.5,132,1,.2,4,i%2?K.blue:K.gold);}
  yield 0.57065217;
  for(const x of [151,154,157]){yield 0.57065217;kb.box(x,.32,130,.16,3.6,.16,K.brown);yield 0.57608696;
  }for(let i=0;i<9;i++){yield 0.57608696;kb.box(150+i*.85,4.1,130,.16,.18,8,K.cream);}
  yield 0.58152174;
  kb.finish();
  yield 0.58695652;
  house('West street small timber shop',...fromReference(716,651),17,9,4.1,K.black);yield 0.5923913;
  house('Tournament red kiosk',...fromReference(808,530),4,3,2.5,K.red);
  // The map shows a steep dark western gable joined to a long green-roofed hall.
  yield 0.59782609;
  const hall=kingdomAssembly('Kingdom green roof restaurant');yield 0.60326087;
  placeFeature(hall.root,'restaurant');yield 0.60869565;
  world.add(hall.root);yield 0.61413043;
  const hb=hall.b;
  yield 0.61956522;
  hall.slab('L shaped green hall footprint',[[-22,-15],[20,-15],[20,15],[5,15],[5,22],[-22,22]],.32,8.8,'#428947');
  yield 0.625;
  hall.slab('Green hall roof terrace',[[-23,-16],[21,-16],[21,16],[6,16],[6,23],[-23,23]],9.12,.28,'#7d9b55');
  yield 0.63043478;
  hall.roof(hb.at(6,0,-1,Math.PI/2),35,29,9.25,4.2,'#96ae65');
  yield 0.63586957;
  hall.roof(hb.at(-14,0,4,Math.PI/2),40,20,9.25,9,K.black);
  // Timber gable faces the southern street; blue dormers repeat the castle's roofs.
  yield 0.64130435;
  for(let row=0;row<18;row++){yield 0.64130435;
    const width=19-row*1.02;hb.box(-14,9.35+row*.48,24.12,width,.48,.25,K.cream);
    hb.box(-14,9.35+row*.48,24.3,.25,.49,.2,K.brown);
  }
  yield 0.64673913;
  for(const y of [10.2,12.4,14.5]){yield 0.64673913;hb.box(-14,y,24.35,Math.max(4,18-(y-9.3)*2),.22,.2,K.brown);}
  yield 0.65217391;
  hb.box(-14,10.5,24.5,4,3.1,.18,'#7399ad');
  yield 0.6576087;
  for(const z of [-5,9]){yield 0.6576087;
    hb.box(-22,11,z,3.7,2.4,4.2,K.cream);
    hall.roof(hb.at(-22,0,z,Math.PI/2),5,5,13.4,2.2,K.blue);
    hb.box(-23.91,11.4,z,.16,1.5,2.2,'#7198ac');
  }
  yield 0.66304348;
  for(let z=-11;z<=18;z+=5){yield 0.66304348;hb.box(-22.08,2,z,.12,2,1.5,'#eeb4c2');hb.box(-22.15,2.9,z,.07,.12,1.6,K.cream);}
  yield 0.66847826;
  hb.box(0,.32,22.08,42,6.7,.2,K.cream);yield 0.67391304;
  for(let x=-20;x<=18;x+=4){yield 0.67391304;hb.box(x,.32,22.3,.23,7,.2,K.brown);hb.box(x+1.7,1.2,22.3,2.6,3.2,.18,'#78948c');}
  yield 0.67934783;
  hb.box(-22.12,.32,4,.2,6.7,34,K.cream);yield 0.68478261;
  for(let z=-12;z<=19;z+=4){yield 0.68478261;hb.box(-22.28,.32,z,.2,7,.23,K.brown);hb.box(-22.28,1.2,z+1.5,.18,3.2,2.4,'#78948c');}yield 0.69021739;
  hb.box(-22.3,5.5,4,.2,.2,34,K.brown);
  yield 0.69565217;
  hb.box(0,5.5,22.35,42,.2,.2,K.brown);yield 0.70108696;
  for(let i=0;i<40;i++){yield 0.70108696;hb.box(-20+i,6.8,23.3,1,.3,2.2,i%3===0?K.red:i%3===1?K.gold:K.blue);}
  yield 0.70652174;
  hall.roof(hb.at(-6,0,-20),30,12,7.4,3.2,'#d88924');yield 0.71195652;
  for(let x=-20;x<=8;x+=4){yield 0.71195652;hb.box(x,.32,-25,.22,7,.22,K.brown);}
  yield 0.7173913;
  hall.sign('皇家宴会厅',-14,6.1,24.6,12,1.1);yield 0.72282609;
  hb.finish();
  // Striped medieval tents occupy grass islands beside the horse track.
  function tent(x:number,z:number,r:number,color:string){
    const g=new THREE.ConeGeometry(r,3.3,12,1,true);for(let i=0;i<12;i++)g.addGroup(i*3,3,i%2);
    const m=new THREE.Mesh(g,[new THREE.MeshStandardMaterial({color}),new THREE.MeshStandardMaterial({color:K.cream})]);m.position.set(x,4,z);m.castShadow=true;world.add(m);
    for(let i=0;i<12;i++){const angle=i*Math.PI/6,p=b.at(x,.32,z,angle);p.box(0,0,r*.8,1.2,2.1,.16,i%2?K.cream:color);}flag(b,x,5.65,z,color);
  }
  yield 0.72826087;
  tent(...fromReference(771,587),3.4,K.red);yield 0.73369565;
  tent(...fromReference(831,526),2.7,K.red);yield 0.73913043;
  tent(...fromReference(866,540),2.8,'#8955b4');
  function banner(x:number,z:number,yaw=0){const p=b.at(x,.32,z,yaw);for(const side of [-1,1]){p.box(side*6,0,0,1.8,2,1.8,side<0?K.blue:K.red);p.box(side*6,2,0,2.2,.3,2.2,K.gold);p.cylinder(side*6,2.3,0,.12,6,K.gold);flag(p,side*6,8.3,0);}const normal=V(Math.sin(yaw),0,Math.cos(yaw));sign('乐高城堡',x+normal.x*.15,6.9,z+normal.z*.15,11,1.7,yaw);}
  yield 0.74456522;
  banner(...fromReference(740,520),-.35);
  yield 0.75;
  const rides=(yield* buildSection(prepareKingdomRides(),0.75,0.75543478));yield 0.75543478;
  world.add(rides.world);yield 0.76086957;
  updates.push(rides.update);
  yield 0.76630435;
  const horseGarden=rides.world.getObjectByName('Royal jousting green ride garden') as THREE.Mesh;
  yield 0.77173913;
  const gardenOutline=[[782,502],[828,489],[874,497],[886,537],[889,584],[847,594],[792,561]].map(([u,v])=>fromReference(u,v));
  yield 0.77717391;
  const gardenGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference([gardenOutline],moatPolygon)),{depth:.16,bevelEnabled:false});yield 0.7826087;
  gardenGeometry.rotateX(-Math.PI/2);yield 0.78804348;
  horseGarden.geometry.dispose();yield 0.79347826;
  horseGarden.geometry=gardenGeometry;
  // DUPLO district: twin white shade sails, a small train and colourful street buildings.
  yield 0.79891304;
  const duplo=kingdomAssembly('DUPLO express and colourful street');yield 0.80434783;
  placeFeature(duplo.root,'duplo');yield 0.80978261;
  world.add(duplo.root);yield 0.81521739;
  const db=duplo.b;
  yield 0.82065217;
  duplo.slab('DUPLO green island',[[-19,-24],[16,-23],[24,-12],[23,15],[14,25],[-18,23],[-24,10]],.08,.1,'#73a64d');
  yield 0.82608696;
  duplo.slab('DUPLO pale play surface',[[-17,-21],[15,-20],[21,-10],[20,14],[12,21],[-15,20],[-21,8]],.19,.13,'#fff0d0');
  yield 0.83152174;
  for(const [x,z,color]of[[-10,-13,'#f2b4cf'],[10,-12,'#f5d465'],[-11,8,'#8dcbdc'],[10,10,'#e2aed2']] as const){yield 0.83152174;const pts:Point[]=[];for(let j=0;j<12;j++){const a=j*Math.PI/6,r=j%2?3.2:5.2;pts.push([x+Math.cos(a)*r,z+Math.sin(a)*r]);}duplo.slab('DUPLO pastel flower paving',pts,.325,.018,color);}
  yield 0.83695652;
  const trainPath=new THREE.CatmullRomCurve3([V(-12,.85,-12),V(4,.85,-15),V(13,.85,-8),V(8,.85,0),V(13,.85,10),V(1,.85,15),V(-14,.85,9),V(-9,.85,-1)],true,'catmullrom',.35);
  yield 0.8423913;
  for(const side of [-1,1]){yield 0.8423913;const ps=trainPath.getSpacedPoints(240).map((p,i)=>p.addScaledVector(V().crossVectors(V(0,1,0),trainPath.getTangentAt(i/240)).normalize(),side*.55));duplo.mesh('DUPLO express rail',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps,true),300,.07,5,true),'#7b8786');}
  yield 0.84782609;
  for(let i=0;i<170;i++){yield 0.84782609;const u=i/170,p=trainPath.getPointAt(u),s=V().crossVectors(V(0,1,0),trainPath.getTangentAt(u)).normalize();db.beam(p.clone().addScaledVector(s,-.8),p.clone().addScaledVector(s,.8),.12,.16,K.light);}
  yield 0.85326087;
  for(let i=0;i<4;i++){yield 0.85326087;const train=new THREE.Group();markAnimated(train);train.name=`Animated DUPLO carriage ${i}`;duplo.root.add(train);const tb=new Bricks(train);tb.brick(0,0,0,1,2,[K.red,K.blue,K.gold,K.green][i],.6);tb.box(0,.6,-1,1.8,1,.3,[K.red,K.blue,K.gold,K.green][i]);duplo.person(tb,0,.6,0,K.red);if(i===0){tb.box(0,.6,1,1.6,1.5,1.4,K.blue);tb.cylinder(0,2.1,1,.3,.7,K.gold);}tb.finish();updates.push(t=>{const u=((t*.000025-i*.05)%1+1)%1,p=trainPath.getPointAt(u),d=trainPath.getTangentAt(u);train.position.copy(p);train.rotation.y=Math.atan2(d.x,d.z);});}
  yield 0.85869565;
  for(const [cx,cz]of[[-7,-7],[9,8]]){yield 0.85869565;
    const verts:number[]=[];const edges=[[-10,-11],[10,-11],[10,11],[-10,11]];for(let i=0;i<4;i++){const a=edges[i],q=edges[(i+1)%4];for(let j=0;j<10;j++){const u=j/10,v=(j+1)/10;verts.push(cx,12,cz,cx+a[0]*(1-u)+q[0]*u,8-Math.sin(u*Math.PI)*1.1,cz+a[1]*(1-u)+q[1]*u,cx+a[0]*(1-v)+q[0]*v,8-Math.sin(v*Math.PI)*1.1,cz+a[1]*(1-v)+q[1]*v);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.computeVertexNormals();duplo.mesh('DUPLO white tensile canopy',g,'#fffef4');
    for(const [x,z]of edges)db.cylinder(cx+x,.32,cz+z,.09,7.8,K.cream);for(let row=0;row<5;row++)db.cylinder(cx,.32+row*2.3,cz,.38,2.3,[K.red,K.blue,K.gold,K.green,K.red][row]);
  }
  // Large studded blocks and palm columns make the shaded play area recognisably DUPLO.
  yield 0.86413043;
  for(const [x,z]of[[-3,-1],[4,7]]){yield 0.86413043;for(let i=0;i<5;i++)db.at(x,.32+i*.65,z,0,.55).brick(0,0,0,2,2,[K.red,K.gold,K.blue,K.green,K.gold][i],1.15);db.at(x,3.6,z,0,.65).brick(0,0,0,3,3,K.blue,.8);}
  yield 0.86956522;
  for(const [x,z]of[[-16,3],[17,0]]){yield 0.86956522;for(let i=0;i<5;i++)db.cylinder(x,.32+i*.7,z,.35,.7,[K.red,K.gold,K.green,K.blue,K.red][i]);for(let i=0;i<6;i++){const p=db.at(x,3.9,z,i*Math.PI/3);p.box(0,0,1.25,.8,.3,3,K.green);p.box(0,-.35,2.5,.65,.4,1.3,'#84b443');}}
  yield 0.875;
  duplo.sign('得宝快车',0,3.7,22,13,1.5,0,K.blue);yield 0.88043478;
  db.finish();
  function colourShop(x:number,z:number,w:number,d:number,h:number,body:string,trim:string){
    const p=b.at(x,.32,z);p.box(0,0,0,w,h,d,body);p.box(0,h,0,w+.4,.2,d+.4,'#b3a4d0');
    for(const side of [-1,1]){p.box(0,h+.2,side*d/2,w+.5,.38,.4,trim);p.box(side*w/2,h+.2,0,.4,.38,d+.5,trim);}
    for(const side of [-1,1])for(let i=0;i<10;i++){const px=-w/2+1+(i*3.1)%(w-2),yy=.7+(i%4)*.85;p.box(px,yy,side*(d/2+.02),.95,.45,.1,[K.blue,K.red,K.gold,K.green][i%4]);}
    p.box(0,0,d/2+.07,2.5,3.5,.14,'#8e9db0');for(let i=0;i<5;i++)p.box(0,.4+i*.58,d/2+.16,2.3,.065,.08,trim);
    for(const xx of [-w/2,w/2])for(const zz of [-d/2,d/2])for(let i=0;i<8;i++)p.cylinder(xx,.2+i*h/8,zz,.27,h/8,i%2?trim:K.cream);
  }
  yield 0.88586957;
  colourShop(...fromReference(634,528),13,11,5.2,K.blue,'#166598');yield 0.89130435;
  colourShop(...fromReference(622,528),8,10,4.2,'#ecc5d3','#e77983');
  // The existing pink pavilion already occupies map landmark 17 beside this street.
  yield 0.89673913;
  colourShop(...fromReference(432,499),11,10,5.2,'#c8dce5',K.blue);
  yield 0.90217391;
  for(const [x,z]of[fromReference(618,545),fromReference(633,552)]){yield 0.90217391;b.cylinder(x,.32,z,.09,1,K.cream);b.cylinder(x,1.32,z,.85,.12,K.cream);b.cylinder(x,1.44,z,.04,1.6,K.cream);mesh('DUPLO cafe white parasol',new THREE.ConeGeometry(1.6,.65,8),K.cream).position.set(x,3.25,z);for(const dx of [-1.2,1.2])b.cylinder(x+dx,.32,z,.35,.7,K.light);}
  yield 0.9076087;
  const [sx,sz]=fromReference(672,609);yield 0.91304348;
  sign('奇趣积木城',sx,5.1,sz,11,2.1,0,'#55a36e');yield 0.91847826;
  for(let i=0;i<7;i++){yield 0.91847826;b.brick(sx-3+(i%2)*1.5,.32+i*.55,sz,1,1,[K.red,K.blue,K.gold,K.green][i%4],.55);}
  // Repeat trees and street furniture only where the connected walking corridor is clear.
  yield 0.92391304;
  const protectedAreas=Object.entries(KINGDOM_PLACEMENTS).map(([key,p])=>({x:p.at[0],z:p.at[1],w:key==='castle'?42:key==='restaurant'?28:key==='duplo'?32:21,d:key==='castle'?30:key==='duplo'?32:26}));
  yield 0.92934783;
  const horseSamples=new THREE.CatmullRomCurve3(rides.world.userData.horseTrackPoints.map((p:number[])=>V(p[0],0,p[2])),true,'catmullrom',.35).getSpacedPoints(220);
  function clear(x:number,z:number,padding=0){return waterDistance(x,z)>3+padding&&!roadIndices.some(r=>r.index.distance(x,z)<r.width/2+padding)&&!protectedAreas.some(p=>Math.abs(x-p.x)<p.w+padding&&Math.abs(z-p.z)<p.d+padding);}
  yield 0.93478261;
  const planted:Point[]=[];
  yield 0.94021739;
  const random=(seed:number)=>{const n=Math.sin(seed)*43758.5453;return n-Math.floor(n);};
  function inPolygon(x:number,z:number,points:Point[]){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [ax,az]=points[i],[bx,bz]=points[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;}return inside;}
  yield 0.94565217;
  for(let i=0;i<3500;i++){yield 0.94565217;
    const x=-30+random(i*12.9898)*390,z=-83+random(i*78.233)*590;
    if(z<115&&x<150||x>150&&x<250&&z<52)continue;
    if(!inPolygon(x,z,KINGDOM_LAND)||inPolygon(x,z,KINGDOM_PLAZA)||!clear(x,z,4)||river.some(p=>inPolygon(x,z,p[0]))||horseSamples.some(p=>Math.hypot(x-p.x,z-p.z)<4)||planted.some(([px,pz])=>Math.hypot(x-px,z-pz)<5.2))continue;
    tree(x,z,1.05+i%4*.13,i%4===0);planted.push([x,z]);
  }
  yield 0.95108696;
  a.finishTrees('Kingdom existing park woodland');
  yield 0.95652174;
  const visitors=new THREE.Group();yield 0.96195652;
  visitors.name='Kingdom visitors';yield 0.9673913;
  world.add(visitors);yield 0.97282609;
  const vb=new Bricks(visitors);
  yield 0.97826087;
  for(const {points,width}of roadSamples){yield 0.97826087;for(let i=14;i<points.length;i+=36){const p=points[i],q=points[Math.min(i+1,points.length-1)],d=q.clone().sub(p).normalize(),x=p.x+d.z*(width/2+1.1),z=p.z-d.x*(width/2+1.1);if(clear(x,z,0)){lamp(x,z);if(i%3===2&&clear(x+d.z*1.2,z-d.x*1.2,2))bench(x+d.z*1.2,z-d.x*1.2,Math.atan2(d.x,d.z));}for(let j=0;j<2;j++)person(vb,p.x+d.z*(j-.5),bridgeHeight(p.x,p.z)+.01,p.z-d.x*(j-.5),j?K.blue:K.red,'walk');}}
  yield 0.98369565;
  vb.finish();
  yield 0.98913043;
  b.finish();yield 0.99456522;
  return {world,update:(t:number)=>updates.forEach(f=>f(t))};
}
