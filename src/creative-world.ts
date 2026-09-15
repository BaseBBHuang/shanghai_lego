import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import fontData from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { Bricks } from './bricks';
import { frontLakeWidening, overlapsFrontBridge } from './lakefront';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = {
  white: '#f3f1de', gray: '#bac4bb', green: '#4cc33e', lime: '#9fd549', roof: '#79c84a',
  yellow: '#f8d522', orange: '#f49924', red: '#e53227', pink: '#df71b1', purple: '#9c4a95',
  blue: '#1388cf', navy: '#1664ac', aqua: '#64c8da', dark: '#20372d', cream: '#fff0ce',
  water: '#32a9d3', grass: '#86bc52',
};
export const CREATIVE_WORLD = { x: 0, z: -111, width: 66, depth: 56, height: 18.6 } as const;
export const OBSERVATION_TOWER = { x: 64, z: 23, height: 63.6 } as const;

/** Shared centreline keeps the river, moving boats and outer-bank paths aligned. */
export function createCreativeRiverCurve() {
  const river = new THREE.CatmullRomCurve3([
    V(-69,0,32),V(-73,0,4),V(-68,0,-32),V(-53,0,-70),V(-22,0,-78),V(25,0,-76),
    V(64,0,-58),V(74,0,-29),V(80,0,3),V(81,0,30),V(49,0,47),V(0,0,44),V(-34,0,44),
  ],true,'catmullrom',.45);
  river.arcLengthDivisions = 900;
  return river;
}

/** The green-roofed exhibit hall and surrounding rides in the two reference views. */
export function createCreativeWorld() {
  const world = new THREE.Group(); world.name = 'LEGOLAND Creative World';
  world.position.set(CREATIVE_WORLD.x, .55, CREATIVE_WORLD.z);
  const bricks = new Bricks(world);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  const font = new FontLoader().parse(fontData);
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = world) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .37 }));
    const object = new THREE.Mesh(geometry, materials.get(color)!);
    object.name = name; object.position.set(x, y, z); object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
  }
  function outline(points: number[][]) {
    const shape = new THREE.Shape(); points.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y)); shape.closePath(); return shape;
  }
  function ground(name: string, points: number[][], y: number, height: number, color: string) {
    const geometry = new THREE.ExtrudeGeometry(outline(points.map(([x, z]) => [x, -z])), { depth: height, bevelEnabled: false }); geometry.rotateX(-Math.PI / 2);
    return mesh(name, geometry, color, 0, y, 0);
  }
  function flat(name: string, shape: THREE.Shape, color: string, x: number, y: number, z: number) {
    const object = mesh(name, new THREE.ShapeGeometry(shape, 64), color, x, y, z); object.rotation.x = -Math.PI / 2; return object;
  }
  function canvasTexture(draw: (ctx: CanvasRenderingContext2D) => void, width = 1024, height = 512) {
    const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; draw(canvas.getContext('2d')!);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8; return texture;
  }
  function print(name: string, map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, parent = world) {
    const object = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
    object.name = name; object.position.set(x, y, z); parent.add(object); return object;
  }
  function letters(text: string, width: number, color: string, x: number, y: number, z: number, parent = world) {
    const geometry = new TextGeometry(text, { font, size: 1.6, depth: .15, curveSegments: 4, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 1 });
    geometry.computeBoundingBox(); const span = geometry.boundingBox!.max.x - geometry.boundingBox!.min.x; geometry.translate(-span / 2, 0, 0);
    const object = mesh(`${text} raised lettering`, geometry, color, x, y, z, parent); object.scale.x = width / span;
  }
  function plate(b: Bricks, x: number, y: number, z: number, w: number, d: number, h: number, color: string, pitch = 3.1) {
    b.box(x, y, z, w, h, d, color);
    for (let sx = -w / 2 + pitch / 2; sx < w / 2 - .2; sx += pitch) for (let sz = -d / 2 + pitch / 2; sz < d / 2 - .2; sz += pitch) b.cylinder(x + sx, y + h, z + sz, pitch * .29, .48, color);
  }
  function uprightPlate(parent: THREE.Group, b: Bricks, x: number, y: number, z: number, w: number, h: number, color: string, nx = 2, ny = 3) {
    b.box(x, y, z, w, h, 1.05, color);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const stud = mesh('Giant facade stud', new THREE.CylinderGeometry(Math.min(w / nx, h / ny) * .29, Math.min(w / nx, h / ny) * .29, .5, 24), color,
        x + (i + .5 - nx / 2) * w / nx, y + (j + .5) * h / ny, z + .78, parent); stud.rotation.x = Math.PI / 2;
    }
  }
  function visitor(b: Bricks, x: number, y: number, z: number, shirt: string, yaw = 0) {
    const p = b.at(x, y, z, yaw, .38);
    for (const dx of [-.36, .36]) p.box(dx, 0, .1, .58, 1.2, .8, C.navy);
    p.box(0, 1.2, 0, 1.45, 1.3, .86, shirt); p.cylinder(0, 2.5, 0, .51, .82, C.yellow); p.cylinder(0, 3.32, 0, .27, .16, C.yellow);
    for (const dx of [-.91, .91]) p.box(dx, 1.35, 0, .4, 1.05, .52, shirt);
  }

  // The lawn follows the inner riverbank so no baseplate studs show through the shore.
  const river=createCreativeRiverCurve();
  const shore=Array.from({length:240},(_,i)=>{
    const u=i/240,p=river.getPointAt(u),inward=V().crossVectors(river.getTangentAt(u),V(0,1,0)).normalize();
    p.addScaledVector(inward,4.8);return [p.x,p.z];
  });
  ground('Creative World lawn island',shore,.04,.16,C.grass);
  ground('Exhibit hall promenade', [[-58,30],[-60,-21],[-51,-60],[-30,-67],[28,-65],[50,-53],[56,-24],[56,22],[42,34],[11,38],[-16,38]], .2, .12, C.cream);

  // Main hall has a genuine recessed entry below a single wide green roof.
  const hall = new THREE.Group(); hall.name = 'Creative World exhibition hall'; world.add(hall);
  const h = new Bricks(hall);
  h.box(0, .32, -2, 66, .45, 56, C.gray);
  h.box(-19.25, .77, -2, 27.5, 17.2, 56, C.white);
  h.box(19.25, .77, -2, 27.5, 17.2, 56, C.white);
  h.box(0, .77, -10, 11, 17.2, 40, C.white);
  h.box(0, 7, 18, 11, 10.97, 16, C.white);
  const roof = mesh('Broad green hall roof', new THREE.BoxGeometry(66.5, .65, 56.5), C.roof, 0, 18.3, -2, hall);
  roof.receiveShadow = true;
  h.box(0, 18.64, -2, 61.5, .045, 51.5, '#83ca4e');
  for (const x of [-33.05, 33.05]) h.box(x, 17.8, -2, .45, 1, 56.3, C.green);
  for (const z of [-30.05, 26.05]) h.box(0, 17.8, z, 66, 1, .45, C.green);
  // Smaller white and green tiles break up the walls between the oversized colored bricks.
  const walls = [h.at(0, 0, 26.1), h.at(33.1, 0, -2, Math.PI / 2), h.at(0, 0, -30.1, Math.PI), h.at(-33.1, 0, -2, -Math.PI / 2)];
  walls.forEach((wall, side) => {
    const cols = side % 2 ? 18 : 22;
    for (let row = 0; row < 7; row++) for (let col = 0; col < cols; col++) {
      const x = (col - (cols - 1) / 2) * 3;
      if (side === 0 && Math.abs(x) < 6 && row < 3) continue;
      const n = (col * 11 + row * 7 + side * 3) % 17;
      wall.box(x, .85 + row * 2.38, 0, 2.95, 2.33, .12, n < 4 ? '#94cb43' : n === 5 ? C.orange : C.white);
    }
    if (side) {
      wall.box(-6, .8, .13, 4.4, 4.9, .16, '#a8c3be');
      wall.box(-6, .9, .25, .14, 4.7, .09, C.white);
    }
  });
  // The toy bricks change size, orientation and height around the full roof perimeter.
  const colors = [C.pink, C.orange, C.red, C.green, C.navy, C.orange, C.pink, C.red, C.gray];
  let cursor = -32;
  for (let i = 0; i < 9; i++) {
    const w = [6, 8, 8, 5, 5, 12, 5, 6, 9][i];
    plate(h, cursor + w / 2, 18.65, -28, w - .12, 4.1, i % 4 === 0 ? 3.2 : 2.2, colors[i]); cursor += w;
  }
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
    const z = -23 + i * 5.4;
    plate(h, side * 31, 18.65, z, 4.2, 5.28, 2 + (i % 3) * .65, colors[(i + (side > 0 ? 3 : 0)) % colors.length], 2.6);
  }
  for (const [x, w, color, height] of [[-27,10,C.green,3.2],[-17.5,8.6,C.pink,2.6],[-9.6,6.8,C.blue,2.2],[12.6,8.4,C.green,3.1],[22,10,C.orange,2.5],[30,5.7,C.yellow,4.1]] as const) plate(h,x,18.65,24,w,4.1,height,color);
  // The large flat bricks on the entry facade match the red/blue/yellow arrangement.
  uprightPlate(hall,h,-23,7.5,26.65,12,11,C.red,2,2);
  uprightPlate(hall,h,-27,1,26.7,6,6,C.navy,1,2);
  uprightPlate(hall,h,-13.5,4.1,26.7,7,4.2,C.orange,2,1);
  uprightPlate(hall,h,17,7.9,26.65,16,9.5,C.navy,3,2);
  uprightPlate(hall,h,26.5,.9,26.7,11.2,8.1,C.yellow,2,2);
  uprightPlate(hall,h,12.5,1,26.7,7.3,5.7,C.pink,2,2);
  uprightPlate(hall,h,-19,18.6,26.65,7,3,C.pink,2,1);
  for (const side of [-1,1]) {
    const sideRoot = new THREE.Group(); sideRoot.name = 'Giant side facade bricks'; sideRoot.position.set(side * 33.55, 0, -2); sideRoot.rotation.y = side * Math.PI / 2; hall.add(sideRoot);
    const b = new Bricks(sideRoot);
    uprightPlate(sideRoot,b,-12,.8,0,8.4,18.7,side > 0 ? C.blue : C.yellow,2,4);
    uprightPlate(sideRoot,b,17,.8,0,6.6,18.7,side > 0 ? C.yellow : C.pink,1,4);
    uprightPlate(sideRoot,b,4.2,1,0,13,3.8,C.orange,4,1);
    b.box(3.3,5.1,0,9.1,2.1,1,C.purple);
    b.box(3.3,7.3,0,9.1,2.8,1,C.gray);
    b.finish();
  }
  h.box(0,.75,28.8,13, .35, 10.4,C.gray);
  for (const x of [-3.2,3.2]) {
    h.box(x,1.1,29.5,6.15,5.6,5.1,'#228d31');
    h.box(x,1.4,32.12,4.95,4.65,.12,'#167f2c');
    h.box(x,1.75,32.21,3.9,3.65,.08,'#216f42');
  }
  h.box(0,6.7,30,13.7,.45,6.4,C.white);
  h.box(0,7.15,30.6,13.3,1.5,4.8,C.white);
  letters('LEGOLAND',12.2,'#1d2723',0,7.35,33.05,hall);
  h.finish();

  // The entrance sculpture is a complete red-capped minifigure, with a printed white torso.
  const figure = new THREE.Group(); figure.name = 'Red cap entrance minifigure'; figure.position.set(0,0,29.4); world.add(figure);
  const f = new Bricks(figure);
  const torso = outline([[-6.1,9.2],[6.1,9.2],[4.65,20.5],[-4.65,20.5]]);
  mesh('White tapered minifigure shirt',new THREE.ExtrudeGeometry(torso,{depth:5.5,bevelEnabled:true,bevelSize:.28,bevelThickness:.25,bevelSegments:3}),C.white,0,0,-2.6,figure);
  f.cylinder(0,20.6,0,1.95,1.2,C.yellow);
  mesh('Yellow minifigure head',new THREE.CylinderGeometry(3.8,3.8,6.2,64),C.yellow,0,24.7,0,figure);
  f.cylinder(0,27.8,0,1.8,.55,C.yellow);
  const faceMap = canvasTexture(ctx => {
    ctx.fillStyle='#29282b';
    for(const x of [305,719]) {ctx.beginPath();ctx.ellipse(x,205,46,57,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fffce5';ctx.beginPath();ctx.arc(x-13,186,12,0,Math.PI*2);ctx.fill();ctx.fillStyle='#29282b';}
    ctx.lineWidth=21;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(231,114);ctx.quadraticCurveTo(300,72,372,117);ctx.moveTo(650,114);ctx.quadraticCurveTo(722,68,786,114);ctx.stroke();
    ctx.beginPath();ctx.moveTo(267,304);ctx.quadraticCurveTo(510,373,762,304);ctx.quadraticCurveTo(681,477,512,478);ctx.quadraticCurveTo(357,477,267,304);ctx.fill();
    ctx.fillStyle='#fff7db';ctx.beginPath();ctx.moveTo(306,325);ctx.quadraticCurveTo(512,376,723,325);ctx.lineTo(691,370);ctx.quadraticCurveTo(512,410,341,370);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ab5336';ctx.beginPath();ctx.ellipse(512,445,75,19,0,0,Math.PI*2);ctx.fill();
  });
  const face = new THREE.Mesh(new THREE.CylinderGeometry(3.825,3.825,5.6,64,1,true,-1.15,2.3),new THREE.MeshBasicMaterial({map:faceMap,transparent:true,depthWrite:false}));
  face.name='Smiling minifigure face';face.position.set(0,24.55,0);figure.add(face);
  const cap = mesh('Red baseball cap dome',new THREE.SphereGeometry(4.15,48,24,0,Math.PI*2,0,Math.PI/2),C.red,0,27.35,-.15,figure);cap.scale.y=.91;
  f.cylinder(0,27.2,-.15,4.15,.55,C.red);
  mesh('Red baseball cap brim',new RoundedBoxGeometry(8.9,.45,4.8,3,.2),C.red,0,27.25,2.6,figure);
  mesh('Cap top button',new THREE.SphereGeometry(.43,16,10),'#d52224',0,31.2,-.15,figure);
  for(const side of [-1,1]) {
    const upper=V(side*5.2,18.8,.1), elbow=V(side*6.8,14,1.2), wrist=V(side*7.6,10.2,2.1);
    for(const [a,b,r] of [[upper,elbow,1.58],[elbow,wrist,1.4]] as const) {
      const sleeve=mesh('Light blue minifigure arm',new THREE.CylinderGeometry(r,r,b.distanceTo(a),24),C.aqua,0,0,0,figure);
      sleeve.position.copy(a).add(b).multiplyScalar(.5);sleeve.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
    }
    const hand=mesh('Yellow minifigure C hand',new THREE.TorusGeometry(1.05,.52,12,28,Math.PI*1.6),C.yellow,side*7.7,9.9,2.4,figure);hand.rotation.z=side<0?-.8:.8;
  }
  const shirtMap=canvasTexture(ctx=>{
    ctx.lineJoin='round';ctx.lineWidth=21;ctx.strokeStyle='#2b252a';
    ctx.fillStyle='#ea453c';ctx.beginPath();ctx.moveTo(574,441);ctx.bezierCurveTo(438,355,351,254,403,166);ctx.bezierCurveTo(450,87,551,128,574,180);ctx.bezierCurveTo(634,84,743,116,761,208);ctx.bezierCurveTo(780,294,659,388,574,441);ctx.closePath();ctx.stroke();ctx.fill();
    for(const [x,y] of [[459,203],[534,248],[647,208],[701,256],[593,327]]){ctx.fillStyle='#ba292b';ctx.beginPath();ctx.ellipse(x,y,19,23,-.4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#2b252a';ctx.lineWidth=7;ctx.stroke();}
    ctx.font='900 165px "PingFang SC",sans-serif';ctx.textAlign='center';ctx.fillStyle='#f9da24';ctx.lineWidth=13;ctx.strokeText('我',309,367);ctx.fillText('我',309,367);
  });
  print('Heart graphic on white shirt',shirtMap,10.6,7.8,0,15.8,3.18,figure);
  f.finish();

  // The low rear annex has a stepped outline, pale green roof and blue/pink giant bricks.
  const annexPoints=[[-31,-40],[-23,-40],[-23,-36],[-12,-36],[-12,-40],[7,-40],[7,-37],[23,-37],[23,-45],[30,-45],[30,-60],[19,-60],[19,-65],[-10,-65],[-10,-61],[-31,-61]];
  ground('Rear exhibit annex',annexPoints,.33,8.2,C.white);
  ground('Pale green annex roof',annexPoints,8.53,.32,'#b9dea5');
  for(let i=0;i<annexPoints.length;i++) {
    const [x,z]=annexPoints[i],[nx,nz]=annexPoints[(i+1)%annexPoints.length];
    const wall=bricks.at((x+nx)/2,8.85,(z+nz)/2,Math.atan2(-(nz-z),nx-x));
    wall.box(0,0,0,Math.hypot(nx-x,nz-z),.65,.38,C.white);
  }
  plate(bricks,-4,8.88,-53,12,7,3.7,C.blue,3.5);
  plate(bricks,-25,8.88,-49,4,9,2.5,C.yellow);
  plate(bricks,21,8.88,-54,4,9,2.2,C.orange);
  bricks.box(-20,8.88,-61,13,2.3,1.5,C.navy);
  uprightPlate(world,bricks,17,1,-36.25,9.5,8.8,C.purple,2,2);
  for(let i=0;i<14;i++) {
    const x=-29+i*3.4;
    bricks.box(x,.7,-39.55,2.5,2.5,.16,i%3?C.white:C.lime);
    if(i%4===0) bricks.box(x,4.6,-39.55,2.5,1.2,.18,C.orange);
  }

  // Sweeping rails, two compact helices and the high left bend follow the building perimeter.
  const track=new THREE.CatmullRomCurve3([
    V(0,9.8,36),V(19,8.4,42),V(34,7.6,40),
    V(44,7.9,39),V(49,7.1,34),V(44,8.4,28),V(37,9.7,31),V(40,11,38),V(49,13,40),
    V(55,21,24),V(54,30,7),V(44,28,1),V(40,19,13),V(43,13,23),
    V(39,7,-7),V(39,6,-32),V(26,6.3,-35),V(1,7,-34),V(-27,7,-34),
    V(-38,10,-31),V(-48,24,-31),V(-55,34,-18),V(-53,29,-1),V(-49,16,15),
    V(-47,6.4,28),V(-39,4.5,33),V(-36,4.8,22),V(-43,5.8,13),
    V(-46,8,2),V(-43,10,-8),V(-49,12,-13),V(-55,13.5,-7),V(-50,15,0),V(-40,16,0),
    V(-39,11,17),V(-38,9,28),V(-31,7.8,36),V(-20,8,41),V(-9,9.1,39),
  ],true,'catmullrom',.38);
  track.arcLengthDivisions=1400;
  const sideAt=(u:number)=>V().crossVectors(V(0,1,0),track.getTangentAt(u)).normalize();
  const trackGroup=new THREE.Group();trackGroup.name='Creative World red roller coaster';world.add(trackGroup);
  const trackBricks=new Bricks(trackGroup);
  for(const rail of [-1,1]) {
    const points=Array.from({length:601},(_,i)=>track.getPointAt(i/600).addScaledVector(sideAt(i/600),rail*.64));
    const path=new THREE.CatmullRomCurve3(points,true);
    mesh('Red coaster running rail',new THREE.TubeGeometry(path,900,.17,7,true),C.red,0,0,0,trackGroup);
  }
  for(let i=0;i<310;i++) {
    const u=i/310,p=track.getPointAt(u),side=sideAt(u);
    trackBricks.beam(p.clone().addScaledVector(side,-.83),p.clone().addScaledVector(side,.83),.15,.17,'#d92321');
    if(i%8===0 && !overlapsFrontBridge(p.x+CREATIVE_WORLD.x,p.z+CREATIVE_WORLD.z,2.8)) {
      trackBricks.box(p.x,.33,p.z,1.35,.35,1.35,C.gray);
      trackBricks.cylinder(p.x,.68,p.z,.16,Math.max(.1,p.y-.84),'#b96545');
      if(p.y>18) trackBricks.beam(V(p.x-2,.68,p.z+1.5),p.clone().add(V(0,-.6,0)),.17,.17,C.red);
    }
  }
  trackBricks.finish();
  const cars:THREE.Group[]=[];
  for(let i=0;i<5;i++) {
    const car=new THREE.Group();car.name='Creative coaster train car';trackGroup.add(car);cars.push(car);
    const b=new Bricks(car),color=[C.red,C.blue,C.purple,C.green,C.orange][i];
    b.box(0,.2,0,1.7,.45,2.3,color);
    for(const x of [-.78,.78]) {b.box(x,.65,0,.24,.75,2.2,color);for(const z of [-.72,.72])b.cylinder(x,.05,z,.25,.2,'#343e3e');}
    b.box(0,.68,-.83,1.4,1,.25,color);b.box(0,.66,.8,1.4,.45,.3,C.yellow);
    b.box(0,.65,0,.9,.65,.55,C.blue);b.cylinder(0,1.3,0,.35,.54,C.yellow);
    b.box(0,1.05,.32,1.25,.14,.15,'#343e3e');b.finish();
  }

  // Slender multicolored observation mast stands outside the east wall on its own round base.
  const tower=new THREE.Group();tower.name='Creative World observation tower';tower.position.set(OBSERVATION_TOWER.x,0,OBSERVATION_TOWER.z);world.add(tower);
  const tb=new Bricks(tower);
  mesh('Observation tower circular base',new THREE.CylinderGeometry(7.2,7.4,.55,64),C.white,0,.55,0,tower);
  mesh('Blue tower entrance ring',new THREE.CylinderGeometry(6.4,6.4,.18,64,1,false,Math.PI*.2,Math.PI*1.6),C.blue,0,.91,0,tower);
  for(let row=0;row<58;row++) {
    const y=1.02+row*.95;
    for(let face=0;face<4;face++) {
      const b=tb.at(0,0,0,face*Math.PI/2);
      b.box(0,y,.62,1.25,.93,.16,[C.red,C.yellow,C.blue,C.green][(row+face)%4]);
    }
  }
  tb.cylinder(0,56.12,0,2.3,2.8,C.blue);tb.cylinder(0,58.92,0,2.4,.5,C.lime);tb.cylinder(0,59.42,0,.11,3.9,C.gray);
  const logoMap=canvasTexture(ctx=>{
    ctx.fillStyle='#fff6da';ctx.fillRect(0,0,512,512);ctx.fillStyle='#d91f24';ctx.fillRect(12,12,488,488);
    ctx.font='italic 900 138px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    ctx.strokeStyle='#181b20';ctx.lineWidth=26;ctx.strokeText('LEGO',256,275,441);
    ctx.strokeStyle='#ffdd28';ctx.lineWidth=15;ctx.strokeText('LEGO',256,275,441);
    ctx.fillStyle='#ffffff';ctx.fillText('LEGO',256,275,441);
  },512,512);
  const flag=print('LEGO flag atop observation tower',logoMap,3.7,3.7,1.65,61.75,0,tower);flag.material.side=THREE.DoubleSide;
  tb.box(0,1,4.5,4.5,.2,3.1,C.lime);
  tb.finish();
  const gondola=new THREE.Group();gondola.name='Observation tower moving gondola';gondola.position.y=37;tower.add(gondola);
  const gb=new Bricks(gondola);
  mesh('Gondola blue lower rim',new THREE.CylinderGeometry(6,6,.45,64),C.blue,0,0,0,gondola);
  mesh('Gondola cabin floor',new THREE.CylinderGeometry(5.8,5.8,.25,64),C.white,0,.28,0,gondola);
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12;
    const pane=mesh('Observation cabin window',new THREE.CylinderGeometry(5.75,5.75,2.65,4,1,true,a+.012,Math.PI/12-.024),'#a7d6d8',0,1.65,0,gondola);
    if(i%3===0)pane.material=materials.get(C.white)??pane.material;
    gb.cylinder(Math.sin(a)*5.82,.38,Math.cos(a)*5.82,.085,2.7,C.white);
    const passenger=gb.at(Math.sin(a)*5,0,Math.cos(a)*5,a);
    if(i%2===0) {passenger.box(0,.45,0,.45,.8,.45,[C.orange,C.red,C.blue][i%3]);passenger.cylinder(0,1.25,0,.25,.45,C.yellow);}
  }
  mesh('Gondola lime roof',new THREE.CylinderGeometry(6.2,6.2,.32,64),C.lime,0,3.22,0,gondola);
  mesh('Gondola blue roof lip',new THREE.TorusGeometry(6.15,.14,8,64),C.blue,0,3.38,0,gondola).rotation.x=Math.PI/2;
  gb.finish();

  // The river loops around the island and meets the existing lake at its southern edge.
  function riverRibbon(name:string,halfWidth:number,y:number,color:string) {
    const vertices:number[]=[],indices:number[]=[];
    for(let i=0;i<=500;i++) {
      const u=i/500,p=river.getPointAt(u),side=V().crossVectors(river.getTangentAt(u),V(0,1,0)).normalize();
      for(const d of [-halfWidth-frontLakeWidening(p.x,p.z),halfWidth]) vertices.push(p.x+side.x*d,y,p.z+side.z*d);
      if(i<500)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    const object=mesh(name,geometry,color);object.material.side=THREE.DoubleSide;return object;
  }
  riverRibbon('Green riverbank',5.7,.11,'#83b763');
  const water=riverRibbon('Creative World river',4.4,.185,C.water);
  water.material=new THREE.MeshPhysicalMaterial({color:C.water,roughness:.25,metalness:.08,clearcoat:.4,side:THREE.DoubleSide});
  water.userData.connectedFrontLake=true;
  for(let i=0;i<95;i++) {
    const u=i/95,p=river.getPointAt(u),tangent=river.getTangentAt(u),a=p.clone().addScaledVector(tangent,-1),b=p.clone().addScaledVector(tangent,1.4);
    a.y=b.y=.21;bricks.beam(a,b,.025,.065,i%3?'#7fd3e7':'#ace8f1');
  }
  // The two distant service bridges retain their existing access to the island.
  function bridge(name:string,ax:number,az:number,bx:number,bz:number) {
    const group=new THREE.Group();group.name=name;group.position.set((ax+bx)/2,0,(az+bz)/2);group.rotation.y=Math.atan2(-(bz-az),bx-ax);world.add(group);
    const b=new Bricks(group),length=Math.hypot(bx-ax,bz-az);
    const deckTop=(t:number)=>.62+3.2*Math.min(1,t/.22,(1-t)/.22);
    const segments=Math.ceil(length/1.15);
    for(let i=0;i<segments;i++) {
      const t=i/segments,next=(i+1)/segments,x=(t-.5)*length,nx=(next-.5)*length;
      b.beam(V(x,deckTop(t)-.19,0),V(nx,deckTop(next)-.19,0),.38,4.5,C.white);
      b.beam(V(x,deckTop(t)-.04,0),V(nx,deckTop(next)-.04,0),.08,3.9,'#f5e9c7');
      for(const z of [-2.12,2.12]) {
        b.beam(V(x,deckTop(t)+1.5,z),V(nx,deckTop(next)+1.5,z),.17,.22,C.white);
        b.beam(V(x,deckTop(t)+.48,z),V(nx,deckTop(next)+.48,z),.1,.17,C.white);
      }
    }
    for(const z of [-2.12,2.12]) {
      for(let i=0;i<=segments;i++)b.box((i/segments-.5)*length,deckTop(i/segments),z,.16,1.5,.16,C.white);
    }
    for(const t of [.015,.985])b.box((t-.5)*length,.19,0,.8,deckTop(t)-.19,4.5,C.gray);
    b.finish();
  }
  bridge('Eastern island bridge',65,-22,94,-31);
  bridge('Northern island bridge',29,-67,35,-88);

  // Water jets follow the actual inner shoreline, leaving the excursion route clear.
  const fountainMaterial=new THREE.MeshBasicMaterial({color:'#d9f8ff',transparent:true,opacity:.65,depthWrite:false});
  for(const targetX of [-54,-44,-34,-24,24,34,44,54]) {
    let closest=Infinity,chosen=0;
    for(let i=0;i<1200;i++) {const p=river.getPointAt(i/1200),distance=Math.abs(p.x-targetX);if(p.z>30&&distance<closest){closest=distance;chosen=i/1200;}}
    const p=river.getPointAt(chosen),inward=V().crossVectors(river.getTangentAt(chosen),V(0,1,0)).normalize();p.addScaledVector(inward,2.7);
    for(let i=0;i<5;i++) {
      const a=i*Math.PI*2/5,curve=new THREE.CatmullRomCurve3([V(p.x,.22,p.z),V(p.x+Math.sin(a)*.12,4.2+i%2*.6,p.z),V(p.x+Math.sin(a)*.35,.24,p.z+Math.cos(a)*.35)]);
      const jet=new THREE.Mesh(new THREE.TubeGeometry(curve,28,.045,5,false),fountainMaterial);jet.name='Riverbank fountain jet';world.add(jet);
    }
  }

  // Canopied excursion boats animate along the same river centreline as the water.
  const boats:THREE.Group[]=[];
  for(let i=0;i<4;i++) {
    const boat=new THREE.Group();boat.name='Creative river excursion boat';world.add(boat);boats.push(boat);
    const b=new Bricks(boat);
    mesh('Boat rounded hull',new RoundedBoxGeometry(2.4,.65,5.7,3,.45),C.yellow,0,.3,0,boat);
    b.box(0,.57,0,2,.18,4.9,C.orange);
    for(const z of [-1.6,0,1.6])b.box(0,.75,z,1.65,.55,.42,i%2?C.green:C.red);
    for(const x of [-.9,.9])for(const z of [-1.9,1.9])b.box(x,.75,z,.12,1.65,.12,C.yellow);
    mesh('Boat canopy',new RoundedBoxGeometry(2.55,.23,5.5,2,.1),i%2?C.green:C.red,0,2.51,0,boat);
    for(let j=0;j<4;j++)visitor(b,(j%2?-.4:.4),.85,-1.2+Math.floor(j/2)*1.6,[C.white,C.red,C.blue,C.orange][j]);
    b.finish();
  }
  // Miniature skyline clusters flank the exhibit hall as in the map.
  function skyline(x:number,z:number,scale=1) {
    const group=new THREE.Group();group.name='Miniature city skyline';group.position.set(x,.32,z);group.scale.setScalar(scale);world.add(group);
    const b=new Bricks(group);
    b.box(0,0,0,10,.2,8,'#bbd998');
    for(const [px,pz,w,depth,height,color] of [[-3,0,1.25,1.25,9,C.blue],[0,-1,1.4,1.4,14,'#75d0de'],[3,1,1.1,1.5,11,'#4cb8d8'],[1.9,-2,1.1,1.1,17,'#84d9df'],[-1,2.5,1.4,1.4,7,'#b6a6b6']] as const) {
      b.box(px,.2,pz,w,height,depth,color);
      for(let row=0;row<height/.6;row++)b.box(px,.4+row*.6,pz+depth/2+.03,w,.05,.04,'#d8e7db');
      for(const dx of [-w/2,w/2])b.box(px+dx,.2,pz+depth/2+.05,.07,height,.07,C.white);
      b.cylinder(px,height+.2,pz,.08,1.8,C.white);
    }
    b.cylinder(-3.3,.2,-2.4,.2,10,'#c4a8a7');
    for(const [y,r] of [[3.2,.85],[7.4,.65]])mesh('Miniature pearl sphere',new THREE.SphereGeometry(r,16,10),C.pink,-3.3,y,-2.4,group);
    b.finish();
  }
  skyline(49,-17,.83);skyline(-46,-61,.62);
  // Compact service kiosk by the observation tower.
  const kiosk=bricks.at(60,.33,4);
  kiosk.box(0,0,0,4.3,2.7,3.4,C.blue);kiosk.box(0,2.7,0,4.8,.25,3.8,C.navy);
  for(const x of [-1.2,1.2])kiosk.box(x,.6,1.74,1.45,1.4,.12,'#b3decb');

  function tree(x:number,z:number,scale:number,conifer=false) {
    const b=bricks.at(x,.21,z,0,scale);b.cylinder(0,0,0,.2,2.2,'#9b9e5c');
    if(conifer) {
      for(let i=0;i<3;i++)mesh('Creative island conifer',new THREE.ConeGeometry((1.55-i*.3)*scale,3*scale,7),'#68a64d',x,(2.6+i*.9)*scale,z);
    } else {
      const crown=mesh('Creative island rounded tree',new THREE.IcosahedronGeometry(1.7*scale,1),'#7dbd4e',x,3.3*scale,z);crown.scale.y=1.4;
    }
  }
  for(const [x,z,scale] of [[-62,29,1],[-63,20,1.1],[-64,9,.8],[-62,-6,1],[-61,-24,.9],[-58,-41,1.1],[-46,-71,.9],[-32,-72,1.1],[-14,-72,1],[9,-70,.9],[36,-63,1.1],[49,-53,.8],[59,-41,1.1],[65,-27,1],[64,-9,.8],[63,4,.9],[58,34,.9],[45,37,.75],[29,37,.9],[-28,38,.9],[-42,36,1],[-38,-45,.9],[36,-46,.9],[-61,-50,1.1],[54,-67,1],[12,-68,.8]]) tree(x,z,scale,(x+z)%3===0);
  for(let i=0;i<27;i++) {
    const side=i%2?-1:1,x=side*(37.6+(i%3)*2.6),z=-30+(i*7%58);
    if(side>0&&z>10)continue;
    visitor(bricks,x,.33,z,[C.red,C.blue,C.white,C.pink][i%4],i*1.7);
  }
  for(const [x,z] of [[16,34],[-18,32],[48,-30],[-18,-35],[18,-34]])visitor(bricks,x,.35,z,C.orange);
  bricks.finish();
  return {world,update:(time:number)=>{
    cars.forEach((car,i)=>{
      const u=((time*.000024-i*.0055)%1+1)%1;
      car.position.copy(track.getPointAt(u));
      const forward=track.getTangentAt(u),right=sideAt(u),up=V().crossVectors(forward,right).normalize();
      car.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,forward));
    });
    gondola.position.y=29+Math.sin(time*.00015)*12;
    gondola.rotation.y=time*.00008;
    boats.forEach((boat,i)=>{
      const u=(time*.000006+i/4+.08)%1,p=river.getPointAt(u),tangent=river.getTangentAt(u);
      boat.position.set(p.x,.21,p.z);boat.rotation.y=Math.atan2(tangent.x,tangent.z);
    });
  }};
}
