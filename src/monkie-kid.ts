import { finishWork } from './loading-work';
import { markAnimated } from './scene-performance';
import { createParkTrees } from './park-trees';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Bricks } from './bricks';
import { CITY_LAYOUT, HEARTLAKE_ROADS, MONKIE_LAYOUT, monkiePoint } from './layout';
import { CLOUD_BASIN_WIDTH, createCloudBasinCurve, createCreativeRiverCurve, creativeToMonkie, RIVER_WATER_Y } from './river-layout';
import { monkieLandShapes } from './river-surface';

type Point=readonly [number,number];
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={cream:'#fff3d6',white:'#f7f0da',pink:'#e6b3d8',rose:'#d896b5',purple:'#8861b3',blue:'#278abd',teal:'#48a5b1',navy:'#27537e',green:'#39a849',lime:'#a9cc70',gold:'#e4b23b',yellow:'#f5ce30',red:'#d93427',orange:'#ef8c26',water:'#2db5dc',grass:'#83b650',stone:'#c9ccba'};

/** The two map views share these silhouettes; signage is attached to the buildings. */
export function createMonkieKid() { return finishWork(prepareMonkieKid()); }

export function* prepareMonkieKid(){
  yield 0;
  const world=new THREE.Group();yield 0.00444444;
  world.name='LEGO Monkie Kid reference district';yield 0.00888889;
  world.position.set(...monkiePoint(0,.55,0));yield 0.01333333;
  world.rotation.y=CITY_LAYOUT.yaw;yield 0.01777778;
  world.scale.set(CITY_LAYOUT.scale,1,CITY_LAYOUT.scale);
  yield 0.02222222;
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>(),updates:((t:number)=>void)[]=[];
  function mesh(name:string,g:THREE.BufferGeometry,color:string,parent:THREE.Object3D=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.64,side:THREE.DoubleSide,shadowSide:THREE.BackSide}));
    const m=new THREE.Mesh(g,materials.get(color)!);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function group(name:string,x=0,z=0,y=0){const g=new THREE.Group();g.name=name;g.position.set(x,y,z);world.add(g);return g;}
  function curve(points:readonly Point[],closed=false){const c=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),closed,'catmullrom',.32);c.arcLengthDivisions=1000;return c;}
  function slab(name:string,points:readonly Point[],y:number,h:number,color:string,parent:THREE.Object3D=world,clipRiver=false){
    const s=new THREE.Shape();points.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();
    const shapes=clipRiver?monkieLandShapes(points):s;
    const g=new THREE.ExtrudeGeometry(shapes,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=mesh(name,g,color,parent);m.position.y=y;return m;
  }
  function organic(name:string,points:readonly Point[],y:number,color:string){return slab(name,curve(points,true).getPoints(points.length*12).map(p=>[p.x,p.z] as Point),y,.04,color);}
  function ribbon(name:string,c:THREE.Curve<THREE.Vector3>,width:number,y:number,color:string,clipRiver=false){
    if(clipRiver){
      const outline:Point[]=[];
      for(const side of [-1,1])for(let i=0;i<=200;i++){
        const u=side<0?i/200:1-i/200,p=c.getPointAt(u),t=c.getTangentAt(u);outline.push([p.x+t.z*width/2*side,p.z-t.x*width/2*side]);
      }
      return slab(name,outline,y-.02,.02,color,world,true);
    }
    const p:number[]=[],idx:number[]=[];
    for(let i=0;i<=400;i++){const a=c.getPointAt(i/400),t=c.getTangentAt(i/400);for(const d of [-width/2,width/2])p.push(a.x+t.z*d,a.y+y,a.z-t.x*d);if(i<400){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return mesh(name,g,color);
  }
  function rim(br:Bricks,points:readonly Point[],y:number,h:number,color:string,width=.26){
    points.forEach(([x,z],i)=>{const [nx,nz]=points[(i+1)%points.length],edge=br.at((x+nx)/2,y,(z+nz)/2,Math.atan2(-(nz-z),nx-x));edge.box(0,0,0,Math.hypot(nx-x,nz-z)+width,h,width,color);});
  }
  function sign(parent:THREE.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,bg:string,fg=C.white,yaw=0){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;const ctx=canvas.getContext('2d')!;
    ctx.fillStyle=bg;ctx.fillRect(0,0,1024,256);ctx.strokeStyle=fg;ctx.lineWidth=10;ctx.strokeRect(12,12,1000,232);ctx.font='900 132px "PingFang SC",sans-serif';ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,137,950);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));m.name=`Facade sign ${text}`;m.position.set(x,y,z);m.rotation.y=yaw;parent.add(m);
  }
  function person(br:Bricks,x:number,y:number,z:number,shirt:string,yaw=0){
    br.visitor(x, y, z, shirt, yaw);
  }
  function window(br:Bricks,x:number,y:number,z:number,w:number,h:number,color=C.navy){
    br.box(x,y,z,w+.22,h+.22,.16,C.white);br.box(x,y+.11,z+.1,w,h,.12,color);br.box(x,y+.12,z+.19,.1,h,.08,C.teal);br.box(x,y+h*.52,z+.2,w,.09,.07,C.white);
  }
  function rooftop(br:Bricks,points:readonly Point[],y:number,parent:THREE.Object3D,color=C.pink){
    slab('Stepped pastel flat roof',points,y,.25,color,parent);rim(br,points,y+.25,.49,C.purple,.3);rim(br,points,y-.32,.52,C.teal,.46);
  }
  function canopy(parent:THREE.Object3D,br:Bricks,x:number,z:number,w:number,d:number,y:number,color:string,trim=C.gold){
    const positions:number[]=[],idx:number[]=[],steps=14;
    for(const side of [-1,1]){
      const start=positions.length/3;
      for(let j=0;j<=steps;j++){const u=j/steps,rz=side*d/2*u,roofY=y+2.1*(1-u)+.65*u*u*u*u;for(const sx of [-1,1])positions.push(x+sx*(w/2+.45*u),roofY,z+rz);if(j<steps){const k=start+j*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}}
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(idx);g.computeVertexNormals();mesh('Swept Chinese tiled roof',g,color,parent);
    for(let sx=-w/2;sx<=w/2;sx+=.63)for(const side of [-1,1]){
      const pts=Array.from({length:9},(_,j)=>{const u=j/8;return V(x+sx,y+2.1*(1-u)+.65*u**4+.04,z+side*d/2*u);});
      mesh('Individual curved ceramic roof tile',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),16,.045,5,false),trim,parent);
    }
    br.box(x,y+2.08,z,w+.7,.2,.24,trim);
    for(const side of [-1,1]){
      br.box(x,y+.61,z+side*d/2,w+1,.22,.26,trim);
      for(const end of [-1,1])br.beam(V(x+end*(w/2-.7),y+.7,z+side*d/2),V(x+end*(w/2+1.1),y+1.7,z+side*d/2),.18,.18,trim);
    }
  }
  function rock(x:number,y:number,z:number,w:number,h:number,d:number,seed=0,parent:THREE.Object3D=world){
    const g=new THREE.CylinderGeometry(.68,1,h,5,1);g.rotateY(seed*.73);const m=mesh('Angular pale mountain rock',g,seed%3===0?'#aeb5a6':seed%3===1?'#d7d9c6':'#c5c9b9',parent);m.position.set(x,y+h/2,z);m.scale.set(w/2,1,d/2);return m;
  }

  // A single forecourt joins the existing road and garden bridge at the stone portal.
  yield 0.02666667;
  organic('Monkie Kid landscaped base',[[-33,20],[-18,-12],[14,-26],[66,-24],[100,-8],[108,30],[108,111],[96,161],[75,173],[3,171],[-30,143],[-36,90]],-.07,C.grass);
  yield 0.03111111;
  slab('Monkie Kid continuous cream plaza',[[-5,-8],[43,-8],[46,14],[39,22],[32,32],[31,44],[40,48],[51,56],[52,91],[59,101],[59,124],[82,126],[82,158],[15,160],[-2,144],[-9,126],[-26,117],[-25,86],[-20,73],[-18,12]],.19,.13,C.cream,world,true);
  yield 0.03555556;
  ribbon('Heartlake road to stone entry',curve([[19,-3],[19,1],[18,5]]),9,.32,C.cream,true);
  yield 0.04;
  ribbon('Creative island bridge to Monkie plaza',curve([[-4,151],[2,151],[10,151],[18,151]]),6.3,.32,C.cream,true);
  yield 0.04444444;
  const pinkLines:Point[][]=[[[26,13],[26,24],[19,24],[19,50],[24,50],[24,65],[19,65],[19,94],[24,94],[24,123],[11,123],[11,135]],[[19,65],[-3,65],[-3,86]],[[19,94],[47,94],[47,123],[24,123]],[[11,123],[-15,123],[-15,96]],[[24,123],[55,123],[55,132]]];
  yield 0.04888889;
  for(const points of pinkLines){yield 0.04888889;for(let i=1;i<points.length;i++){const a=points[i-1],q=points[i],p=b.at((a[0]+q[0])/2,.326,(a[1]+q[1])/2,Math.atan2(-(q[1]-a[1]),q[0]-a[0]));p.box(0,0,0,Math.hypot(q[0]-a[0],q[1]-a[1])+1.7,.017,1.7,C.rose);}}

  // Entrance stone sentinels and yellow diagonal staff, as seen beside the bridge.
  yield 0.05333333;
  const gate=group('Stone portal from Heartlake',-40,15);yield 0.05777778;
  gate.rotation.y=Math.PI/2;yield 0.06222222;
  const gb=new Bricks(gate);
  yield 0.06666667;
  for(const x of [-5.9,5.9]){yield 0.06666667;gb.box(x,.32,0,2.1,.45,2.2,C.stone);rock(x,.77,0,2,5.8,1.6,3,gate);rock(x+.25,5.5,0,1.6,2.5,1.6,5,gate);gb.box(x,2.1,.9,.5,1.1,.2,C.green);}
  yield 0.07111111;
  gb.beam(V(-5.8,6.9,0),V(6.1,8.1,0),.25,.3,C.yellow);yield 0.07555556;
  gb.beam(V(2.5,7.75,0),V(5.2,8.05,0),.29,.34,C.red);yield 0.08;
  sign(gate,'悟空小侠',0,7.3,.18,7.7,1.05,C.yellow,C.red);yield 0.08444444;
  gb.finish();

  // The west L-shaped shop block: cyan fascia, pink roof and lower side extension.
  yield 0.08888889;
  const west=group('Purple L shaped waterside shops',0,30),wb=new Bricks(west);
  yield 0.09333333;
  const westOutline:Point[]=[[-11,-17],[10,-17],[10,-8],[5,-8],[5,6],[11,6],[11,18],[-11,18]];
  yield 0.09777778;
  slab('West street masonry',westOutline,.33,6.4,'#71b8bc',west);yield 0.10222222;
  rooftop(wb,westOutline,6.73,west);
  yield 0.10666667;
  wb.box(-.2,.33,22,22,4.5,7,C.white);yield 0.11111111;
  rooftop(wb,[[-11,18],[11,18],[11,25],[-11,25]],4.83,west,'#d8bee9');
  yield 0.11555556;
  for(let i=0;i<7;i++){yield 0.11555556;const x=-9+i*3;wb.box(x,.34,25.15,2.84,4.3,.14,[C.pink,C.lime,C.teal,C.white][i%4]);window(wb,x,1.15,25.3,1.7,2.3);}
  yield 0.12;
  for(const z of [-13,-7,0,7,14]){yield 0.12;const side=wb.at(11.12,0,z,Math.PI/2);window(side,0,1.2,0,2.5,3.1);}
  yield 0.12444444;
  for(let i=0;i<6;i++){yield 0.12444444;
    const side=wb.at(5.16,0,-6+i*2.05,Math.PI/2);side.box(0,.33,0,1.91,3.6,.15,[C.yellow,C.teal,C.orange,C.pink,C.lime,C.white][i]);window(side,0,1.1,.14,1.1,1.65);
  }
  yield 0.12888889;
  for(let row=0;row<7;row++){yield 0.12888889;for(let col=0;col<11;col++)wb.box(-11.08,.65+row*.73,-15.2+col*2.8,.09,.66,2.6,(row+col)%5?'#78b6c1':'#4a95b2');}
  yield 0.13333333;
  for(const z of [-11,-1,10]){yield 0.13333333;wb.box(-11.15,.4,z,.22,5.9,.28,C.purple);wb.box(-10,7.01,z,1.4,.26,1.4,C.teal);}
  yield 0.13777778;
  const nook=wb.at(7,0,-2,Math.PI/2);yield 0.14222222;
  for(const x of [-3,3]){yield 0.14222222;nook.box(x,.33,0,.2,4.3,.2,C.yellow);yield 0.14666667;
  }nook.box(0,4.6,0,7,.15,4,C.pink);
  yield 0.15111111;
  wb.box(10,4.9,8,3.5,1.2,3,C.pink);yield 0.15555556;
  wb.box(10,6.1,8,.4,1.5,.55,C.navy);yield 0.16;
  wb.box(10,6.8,8,2.4,.6,.55,C.navy);
  yield 0.16444444;
  sign(west,'花果山好物',0,5.9,18.27,11.4,1.4,C.blue);yield 0.16888889;
  wb.finish();

  // Long lilac roofs step around the central courtyard, including the covered right wing.
  yield 0.17333333;
  const street=group('Pastel stepped market street',35,64),sb=new Bricks(street);
  yield 0.17777778;
  const marketOutline:Point[]=[[-10,-20],[4,-20],[4,-7],[14,-7],[14,3],[7,3],[7,19],[-7,19],[-7,9],[-13,9],[-13,-4],[-10,-4]];
  yield 0.18222222;
  slab('Market cream structure',marketOutline,.33,6.2,C.white,street);yield 0.18666667;
  rooftop(sb,marketOutline,6.53,street,'#d8c2ea');
  yield 0.19111111;
  sb.box(-5,6.78,-12,5.2,2.1,4.5,C.blue);yield 0.19555556;
  rooftop(sb,[[-7.7,-14.3],[-2.3,-14.3],[-2.3,-9.7],[-7.7,-9.7]],8.88,street);
  yield 0.2;
  for(const x of [-5,-1,3]){yield 0.2;window(sb,x,.9,19.12,2.6,3.9);sb.box(x,.33,19.35,.25,5.8,.28,[C.yellow,C.red,C.orange][Math.abs(x)%3]);}
  yield 0.20444444;
  for(const z of [-16,-10,0,6,12]){yield 0.20444444;const side=sb.at(-10.18,0,z,-Math.PI/2);window(side,0,1.1,0,2.5,3.2);}
  // Projecting shop boxes and billboards sit on the roof edges visible in both maps.
  yield 0.20888889;
  for(const [x,z,color]of[[-7,-17,C.blue],[-1,-10,C.orange],[3,6,C.teal]] as const){yield 0.20888889;
    sb.box(x,6.78,z,4.8,1.2,.55,C.white);sb.box(x,7,z+.31,4.3,.7,.13,color);
  }
  yield 0.21333333;
  sb.box(-8,7.98,-17,1.7,1.7,.6,C.navy);yield 0.21777778;
  sb.box(-8,9.68,-17,3.2,.25,.6,C.navy);
  yield 0.22222222;
  for(let i=0;i<10;i++){yield 0.22222222;sb.box(-14.4,.33,-9+i*.58,2.1,.24+i*.49,.6,C.blue);}
  yield 0.22666667;
  for(const z of [-16,-9,0,9]){yield 0.22666667;const side=sb.at(7.2,0,z,Math.PI/2);side.box(0,.33,0,2.6,4.8,.16,[C.teal,C.orange,C.pink][Math.abs(z)%3]);window(side,0,1,.15,1.8,2.8);}
  yield 0.23111111;
  const portico=sb.at(10,0,-1);yield 0.23555556;
  for(const x of [-3.2,3.2]){yield 0.23555556;for(const z of [-3.2,3.2])portico.box(x,.33,z,.33,5.95,.33,C.yellow);}
  yield 0.24;
  sign(street,'花果山冒险',0,8.05,18.9,10.5,2,C.white,C.red);yield 0.24444444;
  sign(street,'MONKIE KID',-1,10,-14,9,1.8,C.blue);yield 0.24888889;
  sb.finish();

  // Jade-roofed Chinese pavilion stands in front of the modern street facade.
  yield 0.25333333;
  const temple=group('Jade Chinese market gate',33,88),tb=new Bricks(temple);
  yield 0.25777778;
  tb.box(0,.33,0,12,.3,7,C.stone);yield 0.26222222;
  tb.box(0,.63,-1.8,10,5.8,3.1,C.orange);
  yield 0.26666667;
  for(const x of [-4.9,-1.65,1.65,4.9]){yield 0.26666667;tb.box(x,.63,2.6,.35,5.8,.35,C.red);tb.box(x,.63,2.6,.68,.3,.68,C.gold);}
  yield 0.27111111;
  tb.box(0,4.6,2.7,10.4,.65,.3,C.teal);yield 0.27555556;
  tb.box(0,1.8,-.19,6.5,2.4,.17,C.navy);
  yield 0.28;
  canopy(temple,tb,0,0,12.3,9,6.45,'#359c91','#b8d17c');
  yield 0.28444444;
  sign(temple,'花果山',0,4.25,2.91,5,1.3,C.red,C.yellow);
  yield 0.28888889;
  for(const x of [-4.1,4.1]){yield 0.28888889;tb.cylinder(x,3.6,2.5,.42,.7,C.red);tb.cylinder(x,3.52,2.5,.18,.1,C.gold);tb.box(x,3.2,2.5,.05,.4,.06,C.yellow);}
  yield 0.29333333;
  for(let i=0;i<8;i++){yield 0.29333333;tb.box(-4.2+i*1.2,4.8,2.89,.65,.4,.25,i%2?C.gold:C.green);}
  yield 0.29777778;
  tb.finish();

  // The waterside restaurant has an open roof courtyard and several tiled gables.
  yield 0.30222222;
  const restaurant=group('Riverside Chinese restaurant',-3,97),rb=new Bricks(restaurant);
  yield 0.30666667;
  rb.box(0,.32,0,22,.4,23,C.stone);yield 0.31111111;
  rb.box(0,.72,0,21,5.3,22,C.white);
  yield 0.31555556;
  for(const x of [-9,-5,-1,3,7]){yield 0.31555556;rb.box(x,.75,11.1,3.6,4.7,.12,[C.teal,C.pink,C.lime,C.gold,C.white][(x+9)/4]);window(rb,x,1.1,11.22,2.6,3.4);}
  yield 0.32;
  rb.box(0,6.02,0,21.5,.24,22.5,'#9dbd7f');
  yield 0.32444444;
  const court:Point[]=[[-10.7,-11.2],[10.7,-11.2],[10.7,11.2],[-10.7,11.2]];yield 0.32888889;
  rim(rb,court,6.26,.65,C.white,.25);
  yield 0.33333333;
  for(const z of [-9,9]){yield 0.33333333;canopy(restaurant,rb,0,z,16,4.5,6.15,'#568f65','#bdc998');}
  yield 0.33777778;
  for(const x of [-9,9]){yield 0.33777778;rb.box(x,6.3,0,2.8,.14,15,'#71a96c');for(let i=0;i<15;i++)rb.box(x,6.48,-7+i,.08,.14,.86,'#c2d499');}
  // Raised central tea house, with a curved brown gable inset into the pale green roof.
  yield 0.34222222;
  rb.box(1,6.3,0,7.5,3.7,6,C.cream);yield 0.34666667;
  canopy(restaurant,rb,1,0,8.6,8.6,10,'#799f75','#cfddac');
  yield 0.35111111;
  window(rb,1,6.8,3.1,4.6,2.3,'#98452c');yield 0.35555556;
  sign(restaurant,'悟空小侠',0,5.1,11.4,13,1.5,C.green,C.white);
  yield 0.36;
  const gableShape=new THREE.Shape();yield 0.36444444;
  gableShape.moveTo(-3.2,0);yield 0.36888889;
  gableShape.lineTo(3.2,0);yield 0.37333333;
  gableShape.lineTo(3.2,2);yield 0.37777778;
  gableShape.quadraticCurveTo(1.6,2.1,0,4);yield 0.38222222;
  gableShape.quadraticCurveTo(-1.6,2.1,-3.2,2);yield 0.38666667;
  gableShape.closePath();
  yield 0.39111111;
  const gable=mesh('Curved brown restaurant gable',new THREE.ExtrudeGeometry(gableShape,{depth:.24,bevelEnabled:false}),'#a56841',restaurant);yield 0.39555556;
  gable.position.set(1,8.5,3.15);
  yield 0.4;
  for(let i=0;i<9;i++){yield 0.4;const x=-10+i*2.5;rb.box(x,4.8,13.1,2.42,.15,4,[C.teal,C.pink,C.white,C.green][i%4]);}
  // Blue side stair descends towards the narrow canal.
  yield 0.40444444;
  for(let i=0;i<12;i++){yield 0.40444444;rb.box(-12.1,.34,8-i*.62,2.1,.27+i*.43,.64,C.blue);}
  yield 0.40888889;
  rb.finish();

  // The shared river surface owns the complete S bend and the open boat-basin inlet.
  yield 0.41333333;
  const mainRiver=createCreativeRiverCurve(),riverSamples=mainRiver.getSpacedPoints(1600).map(creativeToMonkie);
  yield 0.41777778;
  const flightCurve=createCloudBasinCurve(),basinSamples=flightCurve.getSpacedPoints(240);
  yield 0.42222222;
  const frontage=curve([[-16.5,95],[-19,112],[-25,127]]);yield 0.42666667;
  ribbon('Canal shop quay',frontage,3.2,.34,C.cream,true);
  yield 0.43111111;
  for(const [x,z,color] of [[-15,115,C.gold],[-21,127,C.blue]] as const){yield 0.43111111;
    const kiosk=group('Canal tiled pavilion',x,z),kb=new Bricks(kiosk);kb.box(0,.32,0,4.8,.3,4.5,C.cream);
    for(const dx of [-1.8,1.8])for(const dz of [-1.6,1.6])kb.box(dx,.62,dz,.18,2.5,.18,C.red);
    canopy(kiosk,kb,0,0,5.2,5.2,3.15,color,C.gold);kb.finish();
  }
  // A raised entrance walk crosses both the river and its inlet without filling the channel.
  yield 0.43555556;
  const entryBridge=curve([[-38,15],[-27,13],[-15,10],[-3,7],[18,5]]),cb=new Bricks(world);
  yield 0.44;
  const entryHeight=(u:number)=>.34+2.8*THREE.MathUtils.smoothstep(Math.min(u,1-u),0,.22);
  yield 0.44444444;
  for(let i=0;i<72;i++){yield 0.44444444;
    const u=i/72,v=(i+1)/72,p=entryBridge.getPointAt(u),q=entryBridge.getPointAt(v),t=entryBridge.getTangentAt(u),nt=entryBridge.getTangentAt(v);
    p.y=entryHeight(u);q.y=entryHeight(v);cb.beam(p,q,.22,4.6,C.cream);
    for(const side of [-1,1]){
      const a=p.clone().add(V(t.z*2.2*side,.22,-t.x*2.2*side)),next=q.clone().add(V(nt.z*2.2*side,.22,-nt.x*2.2*side));
      cb.cylinder(a.x,a.y,a.z,.055,.9,C.teal);cb.beam(a.clone().add(V(0,.9,0)),next.clone().add(V(0,.9,0)),.065,.07,C.teal);
    }
  }
  yield 0.44888889;
  cb.finish();

  // Large green indoor hall with a notched lilac roof and the three primary-colour bands.
  yield 0.45333333;
  const hall=group('Monkie Kid large green indoor hall',43,141),hb=new Bricks(hall);
  yield 0.45777778;
  const hallOutline:Point[]=[[-28,-15],[-17,-15],[-17,-19],[-4,-19],[-4,-17],[10,-17],[10,-20],[25,-20],[25,-10],[29,-10],[29,14],[22,14],[22,18],[-28,18]];
  yield 0.46222222;
  slab('Green hall brick walls',hallOutline,.33,10.5,'#3ba342',hall);yield 0.46666667;
  rooftop(hb,hallOutline,10.83,hall,'#dcb1df');
  yield 0.47111111;
  rim(hb,hallOutline,.4,.45,C.yellow,.17);yield 0.47555556;
  rim(hb,hallOutline,.87,.48,C.red,.18);yield 0.48;
  rim(hb,hallOutline,1.36,.62,C.blue,.19);
  // Small staggered courses make the walls read as assembled toy bricks at close range.
  yield 0.48444444;
  for(let row=0;row<12;row++){yield 0.48444444;for(let col=0;col<24;col++){
    const x=-26.8+col*2.2+(row%2)*.65;if(x>21)continue;
    hb.box(x,2.1+row*.65,18.07,1.98,.58,.1,(col*7+row*3)%7===0?'#69b549':'#38a144');
  }}
  yield 0.48888889;
  for(let row=0;row<11;row++){yield 0.48888889;for(let col=0;col<11;col++)hb.box(29.07,2.1+row*.72,-8+col*1.95,.1,.66,1.8,(col+row)%4?'#399c42':'#70b650');}
  yield 0.49333333;
  for(let row=0;row<11;row++){yield 0.49333333;for(let col=0;col<14;col++)hb.box(-28.07,2.1+row*.72,-12.8+col*2.1,.1,.66,1.96,(col*3+row)%7?'#429d43':'#6fba58');}
  // Open entrance and its low lime canopy sit along the front street, under the signs.
  yield 0.49777778;
  for(const x of [-18,-12,-6,0,6,12]){yield 0.49777778;window(hb,x,1,-19.17,3.7,5,C.navy);hb.box(x,5.8,-20.6,5.6,.2,3.8,[C.blue,C.pink,C.orange][Math.abs(x/6)%3]);hb.box(x-2.4,.33,-22.3,.2,5.45,.2,C.yellow);}
  yield 0.50222222;
  hb.box(6,.4,18.22,12,5.1,.2,'#3f8641');yield 0.50666667;
  hb.box(6,5.5,20,15,.2,4.3,'#b6d077');yield 0.51111111;
  for(const x of [-1,13]){yield 0.51111111;hb.box(x,.33,21.8,.26,5.17,.26,C.lime);}
  yield 0.51555556;
  hb.box(14,11.08,7,6.8,1.8,5.2,'#bd91ce');yield 0.52;
  hb.box(14,12.88,7,7.15,.23,5.55,'#c89cd8');
  yield 0.52444444;
  for(let i=0;i<7;i++){yield 0.52444444;
    const x=-23+i*7.1,z=-13.2+(i%3)*.5,h=1.25+(i%3)*.48;
    hb.box(x,11.08,z,5.7,h,.42,C.white);hb.box(x,11.36,z+.24,5.15,h-.37,.12,[C.orange,C.teal,C.pink,C.blue][i%4]);
    sign(hall,['MONKIE','KID','悟空小侠','齐天大圣'][i%4],x,11.75+h*.2,z+.32,5,Math.min(1.1,h-.3),[C.orange,C.teal,C.pink,C.blue][i%4]);
  }
  // Roof has subtle small studs instead of a smooth featureless slab.
  yield 0.52888889;
  for(let x=-26;x<=20;x+=1.8){yield 0.52888889;for(let z=-10;z<15;z+=1.8){if(x>10&&x<19&&z>3&&z<11)continue;hb.cylinder(x,11.08,z,.19,.065,'#ddb4df');}}
  yield 0.53333333;
  sign(hall,'乐高®悟空小侠',-4,8.3,-19.25,24,2.1,C.red,C.white);yield 0.53777778;
  hb.finish();

  // Low colourful queue roofs sit between the hall and the staff ride.
  yield 0.54222222;
  for(const [x,z,color]of[[54,102,C.blue],[54,109,C.pink],[54,116,'#84b741'],[-8,119,C.teal]] as const){yield 0.54222222;
    const shed=group('Striped queue shelter',x,z),sh=new Bricks(shed);const w=x<0?8:11;
    for(const sx of [-w/2+.4,w/2-.4])for(const sz of [-2.7,2.7])sh.box(sx,.33,sz,.2,3.9,.2,C.yellow);
    for(let i=0;i<16;i++)sh.box(-w/2+(i+.5)*w/16,4.25,0,w/16-.03,.2,6,color);
    for(const sz of [-3,3])sh.box(0,4.13,sz,w,.3,.14,C.white);sh.finish();
  }
  yield 0.54666667;
  const torii=group('Red street gateway',7,132),tt=new Bricks(torii);yield 0.55111111;
  torii.rotation.y=-.08;
  yield 0.55555556;
  for(const x of [-4.6,4.6]){yield 0.55555556;tt.box(x,.33,0,.48,6.3,.48,C.red);tt.box(x,0,0,.85,.35,.85,C.stone);}
  yield 0.56;
  tt.box(0,5.4,0,10.4,.42,.5,C.red);yield 0.56444444;
  tt.box(0,6.4,0,11.8,.3,2.7,C.red);yield 0.56888889;
  tt.box(0,6.72,0,12,.14,2.9,'#ec7955');yield 0.57333333;
  sign(torii,'悟空小侠',0,5.7,.28,4.6,1.2,C.red,C.gold);yield 0.57777778;
  tt.finish();

  // Dragon spinner: radial turquoise arms, dragon-shaped seats and a pale circular deck.
  yield 0.58222222;
  const spinner=group('Dragon spinner circular ride',6,77),sp=new Bricks(spinner);
  yield 0.58666667;
  sp.cylinder(0,.33,0,9.8,.22,C.cream);yield 0.59111111;
  sp.cylinder(0,.55,0,8.8,.1,'#c0d8ae');
  yield 0.59555556;
  for(let i=0;i<28;i++){yield 0.59555556;const a=i*Math.PI*2/28;sp.cylinder(Math.sin(a)*9.5,.56,Math.cos(a)*9.5,.06,1.2,C.gold);}
  yield 0.6;
  const spinDeck=new THREE.Group();yield 0.60444444;
  spinDeck.name='Animated jade dragon spinner';yield 0.60888889;
  spinner.add(spinDeck);yield 0.61333333;
  const sd=new Bricks(spinDeck);yield 0.61777778;
  sd.cylinder(0,.6,0,1.8,1.3,C.teal);yield 0.62222222;
  sd.cylinder(0,1.9,0,1.6,.25,C.gold);
  yield 0.62666667;
  for(let i=0;i<10;i++){yield 0.62666667;
    const a=i*Math.PI/5,seat=sd.at(Math.sin(a)*6.7,1.45,Math.cos(a)*6.7,a);sd.beam(V(0,1.5,0),V(Math.sin(a)*6.8,1.5,Math.cos(a)*6.8),.35,.45,C.teal);
    seat.box(0,0,0,1.6,.4,2.45,C.white);seat.box(0,.4,-.8,1.6,1,.35,C.teal);seat.box(0,.4,.95,1.2,.65,.7,C.teal);seat.box(0,1.05,1.05,.6,.45,.8,C.lime);seat.box(0,1.42,1.4,.4,.23,.5,C.white);
    for(const side of [-1,1]){seat.beam(V(side*.5,1.2,1),V(side*.8,2,1),.12,.12,C.gold);seat.box(side*.7,.3,-.1,.2,.9,1.3,C.gold);}person(seat,0,.45,-.2,[C.red,C.yellow,C.blue][i%3]);
  }
  yield 0.63111111;
  sd.finish();yield 0.63555556;
  sp.finish();yield 0.64;
  updates.push(t=>spinDeck.rotation.y=t*.00013);

  // Red and gold staff tower with dragon relief and moving double-sided seats.
  yield 0.64444444;
  const staff=group('Dragon staff drop ride',33,110),st=new Bricks(staff);
  yield 0.64888889;
  const pad:Point[]=[[-8,-8],[6,-8],[9,-5],[9,6],[6,9],[-6,9],[-9,5],[-9,-5]];yield 0.65333333;
  slab('Staff ride octagonal platform',pad,.33,.2,'#badbdc',staff);yield 0.65777778;
  rim(st,pad,.55,.8,C.orange,.3);
  yield 0.66222222;
  st.cylinder(0,.53,0,1.38,17,C.red);yield 0.66666667;
  st.cylinder(0,1,0,1.55,.55,C.gold);yield 0.67111111;
  st.cylinder(0,14.7,0,1.55,.55,C.gold);yield 0.67555556;
  st.cylinder(0,17.53,0,1.4,.6,C.gold);
  yield 0.68;
  for(const x of [-1.16,1.16]){yield 0.68;st.box(x,1.3,.3,.17,15,.26,C.orange);}
  yield 0.68444444;
  for(const side of [-1,1]){yield 0.68444444;
    st.beam(V(side*1.1,17.6,0),V(side*2.6,19.5,0),.5,.6,C.gold);st.beam(V(side*2.6,19.5,0),V(side*1.1,20.3,0),.5,.6,C.gold);
    st.box(side*1.1,19.5,0,.7,.9,.8,C.red);st.box(side*1.4,19.8,.46,.3,.2,.08,C.white);
    st.beam(V(side*1.4,8.6,-1),V(side*4.4,4,-1),1,1.35,C.teal);st.box(side*4.5,1.1,-1,1.2,3.2,1.5,C.teal);
  }
  yield 0.68888889;
  const lift=new THREE.Group();yield 0.69333333;
  lift.name='Animated staff ride seats';yield 0.69777778;
  staff.add(lift);yield 0.70222222;
  const lb=new Bricks(lift);
  yield 0.70666667;
  for(const side of [-1,1]){yield 0.70666667;const seat=lb.at(0,0,side*2.1,side<0?Math.PI:0);seat.box(0,0,0,5.8,.45,1.6,C.navy);for(let i=0;i<4;i++){const x=-2.1+i*1.4;seat.box(x,.4,-.65,1.1,1.4,.32,C.teal);person(seat,x,.45,0,[C.red,C.blue,C.white][i%3]);seat.box(x,1.35,.5,.8,.1,.13,C.yellow);}}
  yield 0.71111111;
  lb.finish();yield 0.71555556;
  st.finish();yield 0.72;
  updates.push(t=>lift.position.y=2.2+(Math.sin(t*.00038)+1)*4.6);

  // Upper pavilion and narrow blue flight basin, with a warm ochre upturned roof.
  yield 0.72444444;
  const flight=group('Cloud flight pavilion',-9,-14),fb=new Bricks(flight);
  yield 0.72888889;
  fb.box(0,.32,0,22,.25,12,C.cream);yield 0.73333333;
  for(const x of [-9,-4.5,0,4.5,9]){yield 0.73333333;for(const z of [-4,4])fb.box(x,.57,z,.25,5.1,.25,C.gold);}
  yield 0.73777778;
  canopy(flight,fb,0,0,24,13,5.7,'#bdbe79',C.gold);yield 0.74222222;
  sign(flight,'云霄历险',0,5.1,4.22,11,1.2,C.red,C.yellow);yield 0.74666667;
  fb.finish();
  // Rails stop before the junction; there is no wall across the inlet mouth.
  yield 0.75111111;
  for(const side of [-1,1]){yield 0.75111111;for(let i=0;i<38;i++){
    const u=i/55,v=(i+1)/55,p=flightCurve.getPointAt(u),q=flightCurve.getPointAt(v),t=flightCurve.getTangentAt(u),nt=flightCurve.getTangentAt(v),d=(CLOUD_BASIN_WIDTH/2+.13)*side;
    const a=V(p.x+t.z*d,.24,p.z-t.x*d),next=V(q.x+nt.z*d,.24,q.z-nt.x*d);
    b.cylinder(a.x,a.y,a.z,.055,.73,C.blue);b.beam(a.clone().add(V(0,.73,0)),next.clone().add(V(0,.73,0)),.065,.065,C.blue);
  }}
  yield 0.75555556;
  const cloud=group('Animated cloud flight gondola'),cl=new Bricks(cloud);yield 0.76;
  cl.box(0,.38,0,2.5,.45,7.7,C.yellow);
  yield 0.76444444;
  for(const x of [-1.15,1.15]){yield 0.76444444;cl.box(x,.82,0,.22,.5,7.3,C.gold);yield 0.76888889;
  }for(let i=0;i<5;i++){yield 0.76888889;cl.box(0,.84,-2.8+i*1.4,2,.65,.3,C.red);person(cl,0,.85,-2.5+i*1.4,i%2?C.blue:C.white);}yield 0.77333333;
  cl.finish();
  yield 0.77777778;
  updates.push(t=>{const u=.1+(Math.sin(t*.00019)+1)*.09,p=flightCurve.getPointAt(u),v=flightCurve.getTangentAt(u);cloud.position.set(p.x,RIVER_WATER_Y-.38,p.z);cloud.rotation.y=Math.atan2(v.x,v.z);});

  // Mountain flume lagoon wraps a long planted island before entering the rear show building.
  yield 0.78222222;
  organic('Flower Fruit Mountain blue lagoon',[[45,21],[61,12],[87,12],[97,29],[96,47],[89,63],[91,86],[92,105],[79,117],[63,116],[52,103],[55,89],[49,74],[45,57],[40,40]],.16,C.water);
  yield 0.78666667;
  organic('Long rocky island in flume lagoon',[[61,40],[66,49],[66,65],[71,81],[77,95],[81,103],[74,108],[67,97],[62,84],[60,68],[56,56],[55,47]],.22,C.grass);
  // The green roof belongs to the long indoor return channel, with a stepped white parapet.
  yield 0.79111111;
  const returnHall=group('Long green roof flume building'),rh=new Bricks(returnHall);
  yield 0.79555556;
  const returnOutline:Point[]=[[84,30],[104,30],[104,108],[88,108],[88,98],[93,98],[93,42],[84,42]];
  yield 0.8;
  returnOutline.forEach(([x,z],i)=>{
    const [nx,nz]=returnOutline[(i+1)%returnOutline.length];
    if(z===108&&nz===108){rh.box(100,.28,108,8,7.4,.35,'#b8d6b5');rh.box(92,4.6,108,8,3.08,.35,'#b8d6b5');return;}
    const wall=rh.at((x+nx)/2,.28,(z+nz)/2,Math.atan2(-(nz-z),nx-x));wall.box(0,0,0,Math.hypot(nx-x,nz-z),7.4,.35,'#b8d6b5');
  });
  yield 0.80444444;
  slab('Stepped pale green flume roof',returnOutline,7.68,.23,'#98ce88',returnHall);yield 0.80888889;
  rim(rh,returnOutline,7.91,.46,C.white,.27);yield 0.81333333;
  rh.finish();
  yield 0.81777778;
  const mountain=group('Flower Fruit Mountain stone peaks'),mb=new Bricks(mountain);
  // Split peaks leave a true cave opening around the top channel.
  yield 0.82222222;
  for(const [x,z,w,d,h]of[[78,5,8,9,25],[84,9,6,8,31],[89,15,7,8,24],[80,17,7,7,19],[87,23,8,7,16],[73,11,6,8,22],[72,20,6,6,13],[77,27,6,6,11],[90,30,7,7,13],[82,31,7,6,9],[67,25,5,6,8]] as const){yield 0.82222222;
    for(let tier=0;tier<3;tier++){
      const bottom=h*tier/3,height=h/3+.4,factor=1-tier*.14;
      rock(x+Math.sin(tier*2+z)*.65,.23+bottom,z-tier*.45,w*factor,height,d*factor,Math.round(x+z)+tier,mountain);
      if(tier<2)rock(x+w*.26,.23+bottom+h*.2,z+d*.22,w*.55,h*.14,d*.5,Math.round(z)+tier,mountain);
    }
    if(h>15)mb.box(x+.5,h*.6,z+d*.3,1.5,.25,1.6,C.lime);
  }
  yield 0.82666667;
  for(let i=0;i<43;i++){yield 0.82666667;
    const a=i*2.399963,r=5.5+Math.sqrt((i+.5)/43)*9,x=82+Math.cos(a)*r,z=17+Math.sin(a)*r;
    // The southwest notch is the exposed chute, so no rock spans the boat channel.
    if(x<82&&z>11&&Math.abs(x-(88-z*.77))<4.2)continue;
    const height=3+(i*7%9)*1.1;
    rock(x,.22,z,3.2+(i%3)*.9,height,3.3+(i%4)*.55,i,mountain);
    if(i%3===0){rock(x+.7,height*.63,z-.3,2.5,height*.35,2.7,i+1,mountain);mb.box(x+.7,height*.63,z+1,.8,.15,.8,C.lime);}
  }
  yield 0.83111111;
  mb.box(78,23.2,8.6,4.2,5.5,.15,'#333e38');yield 0.83555556;
  rock(77.6,28.7,9.1,6.5,2,4,4,mountain);
  yield 0.84;
  const chute=new THREE.CatmullRomCurve3([V(78,24,9),V(77,23,15),V(72,14,22),V(62,2.1,32),V(58,.34,38)],false,'catmullrom',.4);yield 0.84444444;
  chute.arcLengthDivisions=500;
  yield 0.84888889;
  ribbon('Mountain flume descending water',chute,3.8,0,'#a0dbe1');
  yield 0.85333333;
  for(let i=0;i<70;i++){yield 0.85333333;
    const p=chute.getPointAt(i/70),q=chute.getPointAt((i+1)/70),t=chute.getTangentAt(i/70),n=V(t.z,0,-t.x).normalize();
    for(const side of [-1,1]){const a=p.clone().addScaledVector(n,side*2.07),c=q.clone().addScaledVector(n,side*2.07);a.y+=.4;c.y+=.4;mb.beam(a,c,.2,.25,C.white);}
    if(i%3===0){const a=p.clone().addScaledVector(n,-2.12),q=p.clone().addScaledVector(n,2.12);a.y-=.08;q.y-=.08;mb.beam(a,q,.14,.26,C.white);}
  }
  yield 0.85777778;
  mb.finish();
  // White spray rings and angular rock arches mark the lower tunnel mouths.
  yield 0.86222222;
  for(const [x,z]of[[57,37],[70,107]]){yield 0.86222222;
    for(let i=0;i<10;i++){const a=i*Math.PI*2/10,points=[V(x,.28,z),V(x+Math.cos(a)*2,2.2+(i%3)*.7,z+Math.sin(a)*2),V(x+Math.cos(a)*4,.24,z+Math.sin(a)*4)];const jet=mesh('Flume splash arc',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),22,.055,6,false),'#d6f4e8');jet.castShadow=false;}
  }
  yield 0.86666667;
  for(const [x,z,s]of[[60,45,1],[68,75,.9],[79,101,1.2],[51,29,.8],[46,45,.7],[62,110,.9],[90,108,1.1]] as const){yield 0.86666667;for(let i=0;i<3;i++)rock(x+(i-1)*1.6*s,.22,z+Math.sin(i*2)*1.2,3.4*s,(1.2+i%2)*s,3*s,i);}
  yield 0.87111111;
  for(const x of [84,94]){yield 0.87111111;rock(x,.2,101,4,6,5,3);rock(x,4.8,101,3.4,3,4,4);}yield 0.87555556;
  rock(89,6.6,101,8,2.5,4,5);
  // A red-and-gold Monkey King mech stands beside the chute, holding its long staff.
  yield 0.88;
  const mech=group('Monkey King red gold guardian',77,39),mk=new Bricks(mech);
  yield 0.88444444;
  for(const side of [-1,1]){yield 0.88444444;mk.box(side*1.25,.35,0,1.3,1,3,C.gold);mk.beam(V(side*1.25,1.2,0),V(side*1.8,4,-.4),.9,1,C.red);mk.beam(V(side*1.8,4,-.4),V(side*.9,6.1,0),1.1,1.2,C.gold);mk.box(side*2,6.7,0,1.4,1.2,1.5,C.red);mk.beam(V(side*2.5,7.1,0),V(side*3.3,4.8,.6),.75,.9,C.gold);}
  yield 0.88888889;
  mk.box(0,5.8,0,3,2.8,1.8,C.red);yield 0.89333333;
  mk.box(0,6.2,1,1.6,1.8,.35,C.gold);yield 0.89777778;
  mk.cylinder(0,8.6,0,.9,1.25,C.yellow);yield 0.90222222;
  mk.box(0,9.4,0,2.3,.45,1.7,C.red);yield 0.90666667;
  mk.box(0,9.15,.85,1.4,.25,.1,C.white);
  yield 0.91111111;
  mk.beam(V(-4,.4,1),V(5,15.4,1),.22,.24,C.gold);yield 0.91555556;
  mk.beam(V(3.5,12.9,1),V(5.6,16.4,1),.35,.35,C.red);yield 0.92;
  mk.finish();
  // Boat animation uses the very same visible descent, then the open lagoon and hidden return.
  yield 0.92444444;
  const boatRoute=new THREE.CurvePath<THREE.Vector3>();yield 0.92888889;
  boatRoute.add(chute);
  yield 0.93333333;
  boatRoute.add(new THREE.CatmullRomCurve3([V(58,.34,38),V(50,.34,48),V(55,.34,69),V(62,.34,90),V(66,.34,108),V(85,.34,113),V(91,.34,106),V(98,.34,101),V(98,.34,76),V(98,.34,46),V(94,1.5,34),V(88,10,23),V(84,21,11),V(78,24,9)],false,'catmullrom',.32));
  yield 0.93777778;
  const rafts:THREE.Group[]=[];
  yield 0.94222222;
  for(let i=0;i<3;i++){yield 0.94222222;
    const raft=group('Animated yellow mountain raft'),bb=new Bricks(raft);rafts.push(raft);
    const hull=mesh('Rounded yellow flume hull',new RoundedBoxGeometry(3.45,.55,5.9,3,.45),C.yellow,raft);hull.position.y=.38;
    for(const x of [-1.5,1.5])bb.box(x,.6,0,.28,.55,5.2,C.gold);for(const z of [-1.7,0,1.7]){bb.box(0,.62,z,2.7,.8,.35,C.orange);for(const x of [-.67,.67])person(bb,x,.72,z+.5,[C.red,C.blue,C.white][(i+Math.round(z+2))%3]);}bb.finish();
  }
  yield 0.94666667;
  updates.push(t=>rafts.forEach((raft,i)=>{const u=(.04+t*.000014+i/3)%1,p=boatRoute.getPointAt(u),f=boatRoute.getTangentAt(u),right=V().crossVectors(V(0,1,0),f).normalize(),up=V().crossVectors(f,right).normalize();raft.position.copy(p);raft.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,f));raft.visible=!(p.x>88&&p.z>30&&p.z<108||p.x>81&&p.z<30);}));

  // Border planting is intentionally separate from the public courts and boat channels.
  yield 0.95111111;
  const woodland=createParkTrees(world,b);
  yield 0.95555556;
  const roadSamples=new THREE.CatmullRomCurve3(HEARTLAKE_ROADS.south.map(([x,z])=>V(x-MONKIE_LAYOUT.x,0,z-MONKIE_LAYOUT.z)),false,'catmullrom',.42).getSpacedPoints(300);
  function tree(x:number,z:number,s=1,conifer=false){
    if(z>148&&x>4-2*s&&x<18+2*s)return;
    if(riverSamples.some(p=>Math.hypot(p.x-x,p.z-z)<4.4/CITY_LAYOUT.scale+1.5*s)||basinSamples.some(p=>Math.hypot(p.x-x,p.z-z)<CLOUD_BASIN_WIDTH/2+1.5*s))return;
    if(roadSamples.some(p=>Math.hypot(p.x-x,p.z-z)<HEARTLAKE_ROADS.pavementWidth/2+2*s))return;
    woodland.tree(x,z,s,conifer);
  }
  yield 0.96;
  for(let i=0;i<42;i++){yield 0.96;const z=-16+i*4.35;for(const x of [108,114])tree(x+Math.sin(i*2.4),z,.9+(i%4)*.15,i%3===0);}
  yield 0.96444444;
  for(let i=0;i<22;i++){yield 0.96444444;tree(-16+i*5.4,-22+Math.sin(i*2)*2,1.1+(i%3)*.18,i%3===1);tree(-12+i*5.4,164+Math.sin(i*2)*2,1+(i%4)*.1,i%4===1);}
  yield 0.96888889;
  for(const [x,z,s]of[[-14,17,1.1],[-13,30,.85],[-15,48,1.1],[-11,57,.9],[-4,61,.8],[17,83,.7],[54,16,1],[57,10,.9],[62,50,.85],[64,70,.8],[77,92,.8],[83,116,1],[74,122,1],[3,147,.95],[9,155,.9]]){yield 0.96888889;tree(x,z,s,Math.round(z)%3===0);}
  yield 0.97333333;
  woodland.finish('Monkie Kid clustered border trees');
  yield 0.97777778;
  for(const [x,z]of[[22,18],[24,35],[19,57],[16,72],[20,88],[22,102],[21,120],[5,130],[55,125],[-7,87],[-10,112]]){yield 0.97777778;
    for(let i=0;i<3;i++)person(b,x+i*.8,.34,z+(i%2)*.9,[C.red,C.white,C.blue][i],i*.7);
  }
  yield 0.98222222;
  for(const [x,z]of[[18,16],[16,33],[17,52],[18,91],[21,121],[-10,117],[58,124]]){yield 0.98222222;b.cylinder(x,.33,z,.06,3.9,'#bdbea9');b.cylinder(x,4.23,z,.19,.3,C.cream);b.cylinder(x,4.53,z,.24,.05,C.gold);}

  yield 0.98666667;
  b.finish();
  yield 0.99111111;
  markAnimated(spinDeck, lift, cloud, ...rafts);
  yield 0.99555556;
  return {world,update:(time:number)=>updates.forEach(update=>update(time))};
}
