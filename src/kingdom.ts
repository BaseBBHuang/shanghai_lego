import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import polygonClipping,{type Polygon,type Pair} from 'polygon-clipping';
import { Bricks } from './bricks';
import { monkiePoint } from './layout';
import { polygonShapes,riverPolygonsInMonkie } from './river-surface';
import { K,V,kingdomAssembly,type Point } from './kingdom-builders';
import { createKingdomRides,addDragonFigure } from './kingdom-rides';

import { KINGDOM_LAYOUT,kingdomLocal,KINGDOM_ROADS,KINGDOM_PLACEMENTS,KINGDOM_PLAZA,KINGDOM_LAND,createKingdomRoadCurve,createKingdomMoatCurve,placeFeature,fromReference } from './kingdom-layout';
export { KINGDOM,KINGDOM_ROADS,createKingdomRoadCurve,createKingdomMoatCurve } from './kingdom-layout';

export function createKingdom(){
  const a=kingdomAssembly('LEGO Castle kingdom reference district'),{root:world,b,slab,mesh,roof,tower,wall,house,flag,sign,tree,person,bench,lamp}=a;
  world.position.set(...KINGDOM_LAYOUT.origin);world.rotation.y=KINGDOM_LAYOUT.yaw;world.scale.set(KINGDOM_LAYOUT.scale,KINGDOM_LAYOUT.heightScale,KINGDOM_LAYOUT.scale);
  const updates:((t:number)=>void)[]=[];
  const moat=createKingdomMoatCurve(),moatSamples=moat.getSpacedPoints(650),moatRing:Point[]=[];
  for(const side of [-1,1])for(let i=0;i<=300;i++){const u=side<0?i/300:1-i/300,p=moat.getPointAt(u),t=moat.getTangentAt(u);moatRing.push([p.x+t.z*side*2,p.z-t.x*side*2]);}
  const moatPolygon:Polygon=[moatRing.map(([x,z])=>[x,z])];
  const waterDistance=(x:number,z:number)=>Math.min(...moatSamples.map(p=>Math.hypot(x-p.x,z-p.z)));
  const bridgeHeight=(x:number,z:number)=>.32+1.35*(1-THREE.MathUtils.smoothstep(waterDistance(x,z),5.5,13));
  const river=riverPolygonsInMonkie(1.3).map(p=>p.map(r=>r.map(([x,z])=>{const [wx,,wz]=monkiePoint(x,0,z);return kingdomLocal(wx,wz) as Pair;})));
  // The existing river bank clips the added landscape instead of being buried under it.
  const land:Polygon=[KINGDOM_LAND.map(([x,z])=>[x,z])];
  const landGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference(land,river)),{depth:.09,bevelEnabled:false});landGeometry.rotateX(-Math.PI/2);mesh('Kingdom continuous landscaped ground',landGeometry,'#82b456').position.y=.015;
  for(const name of ['entrance'] as const){
    const {points,width}=KINGDOM_ROADS[name],curve=createKingdomRoadCurve(points),ring:Pair[]=[];
    for(const side of [-1,1])for(let i=0;i<=200;i++){const u=side<0?i/200:1-i/200,p=curve.getPointAt(u),t=curve.getTangentAt(u);ring.push([p.x+t.z*side*(width/2+3),p.z-t.x*side*(width/2+3)]);}
    const geometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference([ring],river,land)),{depth:.09,bevelEnabled:false});geometry.rotateX(-Math.PI/2);mesh(`Kingdom ${name} approach green verge`,geometry,'#82b456').position.y=.015;
  }
  const roadPolygons:Polygon[]=[],roadSamples:{points:THREE.Vector3[];width:number}[]=[];
  for(const {points,width}of Object.values(KINGDOM_ROADS)){
    const c=createKingdomRoadCurve(points),ring:Pair[]=[];for(const side of [-1,1])for(let i=0;i<=200;i++){const u=side<0?i/200:1-i/200,p=c.getPointAt(u),t=c.getTangentAt(u);ring.push([p.x+t.z*side*width/2,p.z-t.x*side*width/2]);}roadPolygons.push([ring]);roadSamples.push({points:c.getSpacedPoints(230),width});
  }
  roadPolygons.push([KINGDOM_PLAZA]);
  const streetGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference(polygonClipping.union(roadPolygons[0],...roadPolygons.slice(1)),river,moatPolygon)),{depth:.13,bevelEnabled:false});streetGeometry.rotateX(-Math.PI/2);
  const streets=mesh('Kingdom connected pedestrian streets',streetGeometry,K.cream);streets.position.y=.19;
  // The channel remains exposed through the plaza. Graded decks carry each street across it.
  const bridgeVertices:number[]=[];
  for(const [name,{points,width}]of Object.entries(KINGDOM_ROADS)){
    const curve=createKingdomRoadCurve(points),count=Math.ceil(curve.getLength()*2);
    const edge=(u:number)=>{const p=curve.getPointAt(u),t=curve.getTangentAt(u);return [-1,1].map(side=>{const x=p.x+t.z*side*width/2,z=p.z-t.x*side*width/2,entryHeight=name==='wizard'?.32+(.52*KINGDOM_PLACEMENTS.wizard.scale-.32)*THREE.MathUtils.smoothstep(u,0,.3):.32;return V(x,Math.max(bridgeHeight(x,z),entryHeight),z);});};
    for(let i=0;i<count;i++){const p=curve.getPointAt((i+.5)/count);if(name!=='wizard'&&waterDistance(p.x,p.z)>14+width/2)continue;const [a,b]=edge(i/count),[c,d]=edge((i+1)/count);bridgeVertices.push(...a.toArray(),...b.toArray(),...d.toArray(),...a.toArray(),...d.toArray(),...c.toArray());}
  }
  const bridgeGeometry=new THREE.BufferGeometry();bridgeGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bridgeVertices,3));bridgeGeometry.computeVertexNormals();mesh('Kingdom graded canal crossings',bridgeGeometry,K.cream);
  // A short level-ended ramp meets the north platform without cutting across either rail.
  const queue=createKingdomRoadCurve(KINGDOM_ROADS.little.points),rampVertices:number[]=[];
  const section=(u:number)=>{const p=queue.getPointAt(u),t=queue.getTangentAt(u);return [-1,1].map(side=>{const x=p.x+t.z*side*1.8,z=p.z-t.x*side*1.8;return V(x,Math.max(bridgeHeight(x,z),.32+1.7612*THREE.MathUtils.smoothstep(u,.9,.985)),z);});};
  for(let i=0;i<240;i++){const [a,b]=section(i/240),[c,d]=section((i+1)/240);rampVertices.push(...a.toArray(),...b.toArray(),...d.toArray(),...a.toArray(),...d.toArray(),...c.toArray());}
  const rampGeometry=new THREE.BufferGeometry();rampGeometry.setAttribute('position',new THREE.Float32BufferAttribute(rampVertices,3));rampGeometry.computeVertexNormals();mesh('Little dragon queue approach',rampGeometry,K.cream);
  // Subtle staggered stone pavers share one texture throughout the street junctions.
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d')!;ctx.fillStyle=K.cream;ctx.fillRect(0,0,256,256);
  for(let row=0;row<4;row++)for(let col=0;col<4;col++){ctx.fillStyle=(row+col*3)%5===0?'#e2dfc8':'#f7efd8';ctx.fillRect(col*64+2,row*64+2,60,60);}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=8;
  const positions=streetGeometry.getAttribute('position'),uv:number[]=[];for(let i=0;i<positions.count;i++)uv.push(positions.getX(i)/12,positions.getZ(i)/12);streetGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));streets.material=new THREE.MeshStandardMaterial({map:texture,roughness:.85});
  // A narrow decorative moat threads both gate bridges, beside the tournament garden.
  slab('Castle blue moat',moatRing,.12,.07,K.water);
  for(let i=0;i<400;i++){const u=i/399,p=moat.getPointAt(u),t=moat.getTangentAt(u);if(roadSamples.some(r=>r.points.some(q=>p.distanceTo(q)<r.width/2+3)))continue;for(const side of [-1,1]){const q=b.at(p.x+t.z*side*2.25,.19,p.z-t.x*side*2.25,Math.atan2(t.x,t.z));q.box(0,0,0,.42,.35,moat.getLength()/399+.06,K.light);}}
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
  gateOnRoad('Kingdom western blue tower bridge',KINGDOM_ROADS.west.points,895,603);gateOnRoad('Kingdom eastern blue tower bridge',KINGDOM_ROADS.north.points,930,452);
  // The castle has a low rectangular block, crenellated terraces and a taller rear keep.
  const castle=kingdomAssembly('Blue spire LEGO castle');placeFeature(castle.root,'castle');world.add(castle.root);
  const cb=castle.b;
  cb.box(0,.12,0,63,.2,48,'#6e9b56');
  for(const side of [-1,1])cb.box(0,.32,side*12,55,13.2,17,K.stone);
  cb.box(16,.32,0,23,13.2,7,K.stone);cb.box(-11.5,7.8,0,32,5.72,7,K.stone);cb.box(-11.5,.32,0,32,.13,7,K.cream);cb.box(0,13.52,0,55.4,.35,41.4,K.light);
  // Open west entrance leaves an actual passage through the gateway extension.
  for(const side of [-1,1]){castle.wall(-31,side*10,6,12,15.5);castle.tower(-34,side*8,2.4,19,false);}
  cb.box(-31,11.8,0,6,4,10,K.stone);cb.box(-32,.19,0,12,.13,6.5,K.brown);
  for(let xx=-27;xx<=27;xx+=1.6)for(const side of [-1,1])cb.box(xx,13.87,side*20.5,1,1.15,.9,K.light);
  for(let zz=-19;zz<=19;zz+=1.6)for(const side of [-1,1])cb.box(side*27.5,13.87,zz,.9,1.15,1,K.light);
  for(const side of [-1,1])for(let row=0;row<17;row++)for(let col=0;col<36;col++){if((row*3+col)%6===0)cb.box(-26.5+col*1.5+(row%2)*.2,.5+row*.72,side*20.54,1.1,.46,.09,K.shade);}
  for(const side of [-1,1])for(let x=-22;x<=22;x+=6)for(const y of [3.2,8.2])castle.arch('Castle recessed arched window',x,y,side*20.56,.8,1.8,side<0?Math.PI:0);
  for(const [x,z,h,r]of[[-27,-20,20,3],[27,-20,24,3],[-27,20,17,3],[27,20,19,3],[-10,-9,28,3],[8,-11,35,3.5],[19,-7,25,2.5]])castle.tower(x,z,r,h,true);
  cb.box(1,13.9,-10,28,10,16,K.stone);cb.box(1,23.9,-10,28.4,.3,16.4,K.light);
  for(const side of [-1,1])for(let x=-10;x<=12;x+=4.5){castle.arch('Castle keep arched window',x,17.1,-10+side*8.04,.85,2.3,side<0?Math.PI:0);for(let row=0;row<10;row++)if((row+Math.round(x*2))%3===0)cb.box(x,14.4+row*.84,-10+side*8.04,1.4,.48,.08,K.shade);}
  for(let x=-12;x<15;x+=1.7)for(const side of [-1,1])cb.box(x,24.2,-10+side*8,.9,1,1,K.light);
  cb.box(16,13.9,7,8,3.5,7,K.stone);cb.box(16,17.4,7,8.5,.4,7.5,K.light);cb.box(16,17.8,7,6.5,.05,5.5,K.shade);
  addDragonFigure(cb.at(-2,15,12,-.4),1.6,true);
  for(let x=-23;x<=23;x+=2)for(let z=-17;z<=17;z+=2){if(z<0&&x>-15&&x<16)continue;cb.at(x,13.87,z,0,.38).stud(0,0,0,K.light);}
  for(const z of [-15,15]){const aw=cb.at(-29,0,z,Math.PI/2);castle.roof(aw,9,6,5.6,1.5,K.red);for(let i=0;i<8;i++)aw.box(-4+i,4.9,3.1,.9,.6,.12,i%2?K.red:K.gold);}
  castle.sign('飞龙过山车',-34.2,10,0,12,1.6,-Math.PI/2);cb.finish();
  // Red and blue roofed service houses stand between the castle and the small coaster.
  house('Dragon red roof shop',...fromReference(939,381),14,10,4.2,K.red);house('Dragon blue roof station',...fromReference(969,395),16,12,5,K.blue);
  // Royal arena: long brown hall, crossing front wing, small projecting entrance.
  const arena=kingdomAssembly('Royal arena timber building');placeFeature(arena.root,'arena',true);world.add(arena.root);
  arena.house('Royal arena long timber hall',165,163,34,13,5.6,K.brown,Math.PI/2);
  arena.house('Royal arena cross wing',165,182,26,11,5.8,K.brown);arena.house('Royal arena entrance porch',166,190,7,7,3.8,K.brown);arena.sign('皇家竞技场',166,4,194,7,1.1,0,K.red);
  arena.b.finish();
  const kioskGroup=kingdomAssembly('Kingdom dark roof kiosk');placeFeature(kioskGroup.root,'kiosk',true);world.add(kioskGroup.root);const kb=kioskGroup.b,kiosk=kb.at(145,.32,124);kiosk.box(0,0,0,18,4,13,K.cream);for(let i=0;i<8;i++)kiosk.box(0,4+i*.22,0,20-i*1.2,.25,15-i*1.2,K.black);kiosk.box(0,5.78,0,10.4,.13,5.4,'#a4a286');
  for(let x=-8;x<=8;x+=3.2){kiosk.box(x,0,6.58,.18,4,.13,K.brown);kiosk.box(x+1.2,1,6.6,1.7,2,.12,'#89998a');}
  for(let i=0;i<9;i++)kb.box(137+i,3.5,132,1,.2,4,i%2?K.blue:K.gold);
  for(const x of [151,154,157])kb.box(x,.32,130,.16,3.6,.16,K.brown);for(let i=0;i<9;i++)kb.box(150+i*.85,4.1,130,.16,.18,8,K.cream);
  kb.finish();
  house('West street small timber shop',...fromReference(716,651),17,9,4.1,K.black);house('Tournament red kiosk',...fromReference(808,530),4,3,2.5,K.red);
  // The map shows a steep dark western gable joined to a long green-roofed hall.
  const hall=kingdomAssembly('Kingdom green roof restaurant');placeFeature(hall.root,'restaurant');world.add(hall.root);const hb=hall.b;
  hall.slab('L shaped green hall footprint',[[-22,-15],[20,-15],[20,15],[5,15],[5,22],[-22,22]],.32,8.8,'#428947');
  hall.slab('Green hall roof terrace',[[-23,-16],[21,-16],[21,16],[6,16],[6,23],[-23,23]],9.12,.28,'#7d9b55');
  hall.roof(hb.at(6,0,-1,Math.PI/2),35,29,9.25,4.2,'#96ae65');
  hall.roof(hb.at(-14,0,4,Math.PI/2),40,20,9.25,9,K.black);
  // Timber gable faces the southern street; blue dormers repeat the castle's roofs.
  for(let row=0;row<18;row++){
    const width=19-row*1.02;hb.box(-14,9.35+row*.48,24.12,width,.48,.25,K.cream);
    hb.box(-14,9.35+row*.48,24.3,.25,.49,.2,K.brown);
  }
  for(const y of [10.2,12.4,14.5])hb.box(-14,y,24.35,Math.max(4,18-(y-9.3)*2),.22,.2,K.brown);
  hb.box(-14,10.5,24.5,4,3.1,.18,'#7399ad');
  for(const z of [-5,9]){
    hb.box(-22,11,z,3.7,2.4,4.2,K.cream);
    hall.roof(hb.at(-22,0,z,Math.PI/2),5,5,13.4,2.2,K.blue);
    hb.box(-23.91,11.4,z,.16,1.5,2.2,'#7198ac');
  }
  for(let z=-11;z<=18;z+=5){hb.box(-22.08,2,z,.12,2,1.5,'#eeb4c2');hb.box(-22.15,2.9,z,.07,.12,1.6,K.cream);}
  hb.box(0,.32,22.08,42,6.7,.2,K.cream);for(let x=-20;x<=18;x+=4){hb.box(x,.32,22.3,.23,7,.2,K.brown);hb.box(x+1.7,1.2,22.3,2.6,3.2,.18,'#78948c');}
  hb.box(-22.12,.32,4,.2,6.7,34,K.cream);for(let z=-12;z<=19;z+=4){hb.box(-22.28,.32,z,.2,7,.23,K.brown);hb.box(-22.28,1.2,z+1.5,.18,3.2,2.4,'#78948c');}hb.box(-22.3,5.5,4,.2,.2,34,K.brown);
  hb.box(0,5.5,22.35,42,.2,.2,K.brown);for(let i=0;i<40;i++)hb.box(-20+i,6.8,23.3,1,.3,2.2,i%3===0?K.red:i%3===1?K.gold:K.blue);
  hall.roof(hb.at(-6,0,-20),30,12,7.4,3.2,'#d88924');for(let x=-20;x<=8;x+=4)hb.box(x,.32,-25,.22,7,.22,K.brown);
  hall.sign('皇家宴会厅',-14,6.1,24.6,12,1.1);hb.finish();
  // Striped medieval tents occupy grass islands beside the horse track.
  function tent(x:number,z:number,r:number,color:string){
    const g=new THREE.ConeGeometry(r,3.3,12,1,true);for(let i=0;i<12;i++)g.addGroup(i*3,3,i%2);
    const m=new THREE.Mesh(g,[new THREE.MeshStandardMaterial({color}),new THREE.MeshStandardMaterial({color:K.cream})]);m.position.set(x,4,z);m.castShadow=true;world.add(m);
    for(let i=0;i<12;i++){const angle=i*Math.PI/6,p=b.at(x,.32,z,angle);p.box(0,0,r*.8,1.2,2.1,.16,i%2?K.cream:color);}flag(b,x,5.65,z,color);
  }
  tent(...fromReference(771,587),3.4,K.red);tent(...fromReference(831,526),2.7,K.red);tent(...fromReference(866,540),2.8,'#8955b4');
  function banner(x:number,z:number,yaw=0){const p=b.at(x,.32,z,yaw);for(const side of [-1,1]){p.box(side*6,0,0,1.8,2,1.8,side<0?K.blue:K.red);p.box(side*6,2,0,2.2,.3,2.2,K.gold);p.cylinder(side*6,2.3,0,.12,6,K.gold);flag(p,side*6,8.3,0);}const normal=V(Math.sin(yaw),0,Math.cos(yaw));sign('乐高城堡',x+normal.x*.15,6.9,z+normal.z*.15,11,1.7,yaw);}
  banner(...fromReference(740,520),-.35);
  const rides=createKingdomRides();world.add(rides.world);updates.push(rides.update);
  const horseGarden=rides.world.getObjectByName('Royal jousting green ride garden') as THREE.Mesh;
  const gardenOutline=[[782,502],[828,489],[874,497],[886,537],[889,584],[847,594],[792,561]].map(([u,v])=>fromReference(u,v));
  const gardenGeometry=new THREE.ExtrudeGeometry(polygonShapes(polygonClipping.difference([gardenOutline],moatPolygon)),{depth:.16,bevelEnabled:false});gardenGeometry.rotateX(-Math.PI/2);horseGarden.geometry.dispose();horseGarden.geometry=gardenGeometry;
  // DUPLO district: twin white shade sails, a small train and colourful street buildings.
  const duplo=kingdomAssembly('DUPLO express and colourful street');placeFeature(duplo.root,'duplo');world.add(duplo.root);const db=duplo.b;
  duplo.slab('DUPLO green island',[[-19,-24],[16,-23],[24,-12],[23,15],[14,25],[-18,23],[-24,10]],.08,.1,'#73a64d');
  duplo.slab('DUPLO pale play surface',[[-17,-21],[15,-20],[21,-10],[20,14],[12,21],[-15,20],[-21,8]],.19,.13,'#fff0d0');
  for(const [x,z,color]of[[-10,-13,'#f2b4cf'],[10,-12,'#f5d465'],[-11,8,'#8dcbdc'],[10,10,'#e2aed2']] as const){const pts:Point[]=[];for(let j=0;j<12;j++){const a=j*Math.PI/6,r=j%2?3.2:5.2;pts.push([x+Math.cos(a)*r,z+Math.sin(a)*r]);}duplo.slab('DUPLO pastel flower paving',pts,.325,.018,color);}
  const trainPath=new THREE.CatmullRomCurve3([V(-12,.85,-12),V(4,.85,-15),V(13,.85,-8),V(8,.85,0),V(13,.85,10),V(1,.85,15),V(-14,.85,9),V(-9,.85,-1)],true,'catmullrom',.35);
  for(const side of [-1,1]){const ps=trainPath.getSpacedPoints(240).map((p,i)=>p.addScaledVector(V().crossVectors(V(0,1,0),trainPath.getTangentAt(i/240)).normalize(),side*.55));duplo.mesh('DUPLO express rail',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps,true),300,.07,5,true),'#7b8786');}
  for(let i=0;i<170;i++){const u=i/170,p=trainPath.getPointAt(u),s=V().crossVectors(V(0,1,0),trainPath.getTangentAt(u)).normalize();db.beam(p.clone().addScaledVector(s,-.8),p.clone().addScaledVector(s,.8),.12,.16,K.light);}
  for(let i=0;i<4;i++){const train=new THREE.Group();markAnimated(train);train.name=`Animated DUPLO carriage ${i}`;duplo.root.add(train);const tb=new Bricks(train);tb.brick(0,0,0,1,2,[K.red,K.blue,K.gold,K.green][i],.6);tb.box(0,.6,-1,1.8,1,.3,[K.red,K.blue,K.gold,K.green][i]);duplo.person(tb,0,.6,0,K.red);if(i===0){tb.box(0,.6,1,1.6,1.5,1.4,K.blue);tb.cylinder(0,2.1,1,.3,.7,K.gold);}tb.finish();updates.push(t=>{const u=((t*.000025-i*.05)%1+1)%1,p=trainPath.getPointAt(u),d=trainPath.getTangentAt(u);train.position.copy(p);train.rotation.y=Math.atan2(d.x,d.z);});}
  for(const [cx,cz]of[[-7,-7],[9,8]]){
    const verts:number[]=[];const edges=[[-10,-11],[10,-11],[10,11],[-10,11]];for(let i=0;i<4;i++){const a=edges[i],q=edges[(i+1)%4];for(let j=0;j<10;j++){const u=j/10,v=(j+1)/10;verts.push(cx,12,cz,cx+a[0]*(1-u)+q[0]*u,8-Math.sin(u*Math.PI)*1.1,cz+a[1]*(1-u)+q[1]*u,cx+a[0]*(1-v)+q[0]*v,8-Math.sin(v*Math.PI)*1.1,cz+a[1]*(1-v)+q[1]*v);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.computeVertexNormals();duplo.mesh('DUPLO white tensile canopy',g,'#fffef4');
    for(const [x,z]of edges)db.cylinder(cx+x,.32,cz+z,.09,7.8,K.cream);for(let row=0;row<5;row++)db.cylinder(cx,.32+row*2.3,cz,.38,2.3,[K.red,K.blue,K.gold,K.green,K.red][row]);
  }
  // Large studded blocks and palm columns make the shaded play area recognisably DUPLO.
  for(const [x,z]of[[-3,-1],[4,7]]){for(let i=0;i<5;i++)db.at(x,.32+i*.65,z,0,.55).brick(0,0,0,2,2,[K.red,K.gold,K.blue,K.green,K.gold][i],1.15);db.at(x,3.6,z,0,.65).brick(0,0,0,3,3,K.blue,.8);}
  for(const [x,z]of[[-16,3],[17,0]]){for(let i=0;i<5;i++)db.cylinder(x,.32+i*.7,z,.35,.7,[K.red,K.gold,K.green,K.blue,K.red][i]);for(let i=0;i<6;i++){const p=db.at(x,3.9,z,i*Math.PI/3);p.box(0,0,1.25,.8,.3,3,K.green);p.box(0,-.35,2.5,.65,.4,1.3,'#84b443');}}
  duplo.sign('得宝快车',0,3.7,22,13,1.5,0,K.blue);db.finish();
  function colourShop(x:number,z:number,w:number,d:number,h:number,body:string,trim:string){
    const p=b.at(x,.32,z);p.box(0,0,0,w,h,d,body);p.box(0,h,0,w+.4,.2,d+.4,'#b3a4d0');
    for(const side of [-1,1]){p.box(0,h+.2,side*d/2,w+.5,.38,.4,trim);p.box(side*w/2,h+.2,0,.4,.38,d+.5,trim);}
    for(const side of [-1,1])for(let i=0;i<10;i++){const px=-w/2+1+(i*3.1)%(w-2),yy=.7+(i%4)*.85;p.box(px,yy,side*(d/2+.02),.95,.45,.1,[K.blue,K.red,K.gold,K.green][i%4]);}
    p.box(0,0,d/2+.07,2.5,3.5,.14,'#8e9db0');for(let i=0;i<5;i++)p.box(0,.4+i*.58,d/2+.16,2.3,.065,.08,trim);
    for(const xx of [-w/2,w/2])for(const zz of [-d/2,d/2])for(let i=0;i<8;i++)p.cylinder(xx,.2+i*h/8,zz,.27,h/8,i%2?trim:K.cream);
  }
  colourShop(...fromReference(634,528),13,11,5.2,K.blue,'#166598');colourShop(...fromReference(622,528),8,10,4.2,'#ecc5d3','#e77983');
  // The existing pink pavilion already occupies map landmark 17 beside this street.
  colourShop(...fromReference(432,499),11,10,5.2,'#c8dce5',K.blue);
  for(const [x,z]of[fromReference(618,545),fromReference(633,552)]){b.cylinder(x,.32,z,.09,1,K.cream);b.cylinder(x,1.32,z,.85,.12,K.cream);b.cylinder(x,1.44,z,.04,1.6,K.cream);mesh('DUPLO cafe white parasol',new THREE.ConeGeometry(1.6,.65,8),K.cream).position.set(x,3.25,z);for(const dx of [-1.2,1.2])b.cylinder(x+dx,.32,z,.35,.7,K.light);}
  const [sx,sz]=fromReference(672,609);sign('奇趣积木城',sx,5.1,sz,11,2.1,0,'#55a36e');for(let i=0;i<7;i++)b.brick(sx-3+(i%2)*1.5,.32+i*.55,sz,1,1,[K.red,K.blue,K.gold,K.green][i%4],.55);
  // Repeat trees and street furniture only where the connected walking corridor is clear.
  const protectedAreas=Object.entries(KINGDOM_PLACEMENTS).map(([key,p])=>({x:p.at[0],z:p.at[1],w:key==='castle'?42:key==='restaurant'?28:key==='duplo'?32:21,d:key==='castle'?30:key==='duplo'?32:26}));
  const horseSamples=new THREE.CatmullRomCurve3(rides.world.userData.horseTrackPoints.map((p:number[])=>V(p[0],0,p[2])),true,'catmullrom',.35).getSpacedPoints(220);
  function clear(x:number,z:number,padding=0){return waterDistance(x,z)>3+padding&&!roadSamples.some(r=>r.points.some(p=>Math.hypot(x-p.x,z-p.z)<r.width/2+padding))&&!protectedAreas.some(p=>Math.abs(x-p.x)<p.w+padding&&Math.abs(z-p.z)<p.d+padding);}
  const planted:Point[]=[];
  const random=(seed:number)=>{const n=Math.sin(seed)*43758.5453;return n-Math.floor(n);};
  function inPolygon(x:number,z:number,points:Point[]){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [ax,az]=points[i],[bx,bz]=points[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;}return inside;}
  for(let i=0;i<3500;i++){
    const x=-30+random(i*12.9898)*390,z=-83+random(i*78.233)*590;
    if(z<115&&x<150||x>150&&x<250&&z<52)continue;
    if(!inPolygon(x,z,KINGDOM_LAND)||inPolygon(x,z,KINGDOM_PLAZA)||!clear(x,z,4)||river.some(p=>inPolygon(x,z,p[0]))||horseSamples.some(p=>Math.hypot(x-p.x,z-p.z)<4)||planted.some(([px,pz])=>Math.hypot(x-px,z-pz)<5.2))continue;
    tree(x,z,1.05+i%4*.13,i%4===0);planted.push([x,z]);
  }
  a.finishTrees('Kingdom existing park woodland');
  const visitors=new THREE.Group();visitors.name='Kingdom visitors';world.add(visitors);const vb=new Bricks(visitors);
  for(const {points,width}of roadSamples)for(let i=14;i<points.length;i+=36){const p=points[i],q=points[Math.min(i+1,points.length-1)],d=q.clone().sub(p).normalize(),x=p.x+d.z*(width/2+1.1),z=p.z-d.x*(width/2+1.1);if(clear(x,z,0)){lamp(x,z);if(i%3===2&&clear(x+d.z*1.2,z-d.x*1.2,2))bench(x+d.z*1.2,z-d.x*1.2,Math.atan2(d.x,d.z));}for(let j=0;j<2;j++)person(vb,p.x+d.z*(j-.5),bridgeHeight(p.x,p.z)+.01,p.z-d.x*(j-.5),j?K.blue:K.red,'walk');}
  vb.finish();
  b.finish();return {world,update:(t:number)=>updates.forEach(f=>f(t))};
}
