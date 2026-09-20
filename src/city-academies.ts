import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { STATION_PLAZA_LOOP, cityPoint } from './layout';

export const CITY_ACADEMIES = {
  center: cityPoint(76, 2, -20),
  station: cityPoint(83, 3, -24),
  junior: cityPoint(70, 2, 22),
  hall: cityPoint(37, 6, -64),
};
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = {
  white: '#f9f5e7', cream: '#f3ebd1', navy: '#244e70', blue: '#247eb5',
  yellow: '#f5c848', gold: '#e7ad26', orange: '#dd8b20', glass: '#a1c7cf',
  dark: '#43464b', road: '#c7c6b7', green: '#78ab56', lilac: '#dad3e8',
};

/** Detailed buildings in city-local coordinates, sharing the existing precinct and track. */
export function createCityAcademies() {
  const world = new THREE.Group(); world.name = 'City station and academies precinct';
  const b = new Bricks(world), materials = new Map<string, THREE.MeshStandardMaterial>();
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = world) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .55 }));
    const o = new THREE.Mesh(geometry, materials.get(color)!); o.name = name; o.position.set(x, y, z);
    o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
  }
  function slab(name: string, outline: number[][], y: number, depth: number, color: string, parent = world, holes: number[][][] = []) {
    const shape = new THREE.Shape();
    outline.forEach(([x, z], i) => i ? shape.lineTo(x, -z) : shape.moveTo(x, -z)); shape.closePath();
    for (const points of holes) { const hole = new THREE.Path(); points.forEach(([x, z], i) => i ? hole.lineTo(x, -z) : hole.moveTo(x, -z)); hole.closePath(); shape.holes.push(hole); }
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
    return mesh(name, geo, color, 0, y, 0, parent);
  }
  function group(name: string, x: number, z: number, yaw = 0) { const g = new THREE.Group(); g.name = name; g.position.set(x, 0, z); g.rotation.y = yaw; world.add(g); return g; }
  function sign(text: string, width: number, height: number, x: number, y: number, z: number, parent: THREE.Group, color = C.white) {
    const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = Math.round(1024 * height / width);
    const ctx = canvas.getContext('2d')!; ctx.fillStyle = color; ctx.font = `700 ${canvas.height * .7}px "PingFang SC", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 512, canvas.height / 2, 980);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    const o = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }));
    o.name = text; o.position.set(x, y, z); parent.add(o);
  }
  function clock(x: number, y: number, z: number, radius: number, parent: THREE.Group, bricks: Bricks) {
    mesh('Clock brass surround', new THREE.CircleGeometry(radius + .1, 40), C.gold, x, y, z, parent);
    mesh('Clock ivory dial', new THREE.CircleGeometry(radius, 40), C.white, x, y, z + .02, parent);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6; bricks.beam(V(x + Math.sin(a) * radius * .76, y + Math.cos(a) * radius * .76, z + .04), V(x + Math.sin(a) * radius * .9, y + Math.cos(a) * radius * .9, z + .04), .035, .035, C.navy);
    }
    bricks.beam(V(x, y, z + .055), V(x + radius * .42, y + radius * .48, z + .055), .055, .04, C.navy);
    bricks.beam(V(x, y, z + .06), V(x - radius * .36, y - radius * .08, z + .06), .065, .04, C.navy);
  }
  function gable(name: string, width: number, depth: number, bottom: number, rise: number, color: string, parent: THREE.Group, x = 0, z = 0) {
    const shape = new THREE.Shape(); shape.moveTo(-width / 2, 0); shape.lineTo(0, rise); shape.lineTo(width / 2, 0); shape.closePath();
    return mesh(name, new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), color, x, bottom, z - depth / 2, parent);
  }
  function window(p: Bricks, x: number, y: number, z: number, width: number, height: number) {
    p.box(x, y, z, width + .24, height + .2, .16, C.white); p.box(x, y + .12, z + .1, width, height - .04, .05, C.glass);
    p.box(x, y + .12, z + .14, .1, height, .045, C.navy); p.box(x, y + height * .52, z + .14, width, .09, .045, C.navy);
  }
  function person(p: Bricks, x: number, y: number, z: number, color: string, yaw = 0) {
    const h = p.at(x, y, z, yaw, .42);
    for (const side of [-1, 1]) h.box(side * .26, 0, 0, .43, 1, .55, C.navy);
    h.box(0, 1, 0, 1.12, 1.05, .65, color); h.cylinder(0, 2.05, 0, .4, .65, C.yellow);
    for (const side of [-1, 1]) { h.box(side * .7, 1.05, 0, .28, .8, .4, color); h.cylinder(side * .7, .88, 0, .17, .24, C.yellow); }
  }

  // Station: an open colonnade, inset golden roof panels and a small black gabled clock tower.
  const station = group('LEGO City railway station', 83, -24, -Math.PI / 2), st = new Bricks(station);
  st.box(-2, .3, 0, 35.8, .3, 13.7, '#c8c8bd'); st.box(-2, .6, 0, 35, .1, 12.9, C.cream);
  st.box(-2, .7, -1.2, 32.8, 3.7, 6.8, '#878b80');
  for (const x of [-18, -13.5, -9, -4.5, 0, 4.5, 9, 13.5]) {
    for (const z of [-5.4, 5.4]) { st.box(x, .7, z, .36, 4.25, .36, C.yellow); st.box(x, .65, z, .48, .25, .48, C.dark); }
    st.box(x, 1.05, 2.29, .22, 2.85, .18, C.navy);
  }
  for (let i = 0; i < 7; i++) { const x = -15.75 + i * 4.5; st.box(x, 1.1, 2.23, 3.95, 2.6, .14, C.glass); st.box(x, 1.1, 2.34, .13, 2.6, .1, C.white); st.box(x, 3.65, 2.4, 3.8, .16, .3, C.yellow); }
  st.box(-2, 4.45, 0, 35.6, .5, 13.1, C.dark); st.box(-2, 4.95, 0, 35, .16, 12.6, C.navy);
  for (const [x, w] of [[-13.05, 11.9], [-.8, 11.45], [10.05, 8.9]]) {
    st.box(x, 5.11, 0, w, .12, 11.5, C.gold); st.box(x, 5.23, 0, w - .48, .065, 11, '#f4ca55');
  }
  for (const side of [-1, 1]) {
    st.box(-2, 5.13, side * 6.3, 35.6, .23, .23, C.navy);
    st.box(-2+side * 17.7, 4.4, 0, .22, .55, 13.1, C.navy);
    st.box(-2, 4.65, side * 6.59, 35.6, .12, .065, C.gold);
  }
  st.box(.3, 5.1, .3, 5.5, 3.7, 5.4, C.yellow);
  st.box(.3, 6.05, 3.03, 2.25, 2.1, .14, C.navy); clock(.3, 7.14, 3.14, .83, station, st);
  gable('Station charcoal pitched clock roof', 7, 7.4, 8.65, 2.8, '#404448', station, .3, -.35);
  st.box(.3, 8.5, 3.3, 6.9, .2, .32, C.dark);
  for (const x of [-2.35, 2.95]) st.box(x, 5.2, 3.1, .2, 3.25, .2, C.gold);
  st.box(0, 3.95, 6.56, 18, .7, .15, C.navy); sign('乐高城市火车站', 15.5, .66, 0, 4.31, 6.66, station, C.yellow);
  for (const x of [-10, -5, 6, 11]) { st.box(x, .72, 4.1, 2.6, .48, .6, C.navy); st.box(x, 1.2, 4.35, 2.6, .45, .12, C.navy); }
  for (let i = 0; i < 12; i++) st.box(-18 + i * 2.9, .71, -6.05, 1.8, .025, .32, C.yellow);
  for (const [x,z,c] of [[-7,4.8,C.blue],[3,4.8,'#de6253'],[10,4.5,C.white]] as const) person(st,x,.72,z,c);
  st.finish();

  // School roof is a real courtyard opening; the right-hand practice lane remains visible.
  const school = group('Junior driving school pavilion', 70, 22), sb = new Bricks(school);
  const outer = [[-14,-14],[14,-14],[14,14],[-14,14]], courtyard = [[-8,-11],[1.7,-11],[1.7,3],[-4.5,3],[-8,.4]];
  slab('Junior school raised white plinth',outer,.3,.28,C.white,school);
  slab('Junior school pale paving',outer.map(([x,z])=>[x*.975,z*.975]),.58,.06,C.cream,school);
  slab('Junior school recessed courtyard paving',courtyard,.64,.012,'#d2d6ce',school);
  const roofOutline=[[-14,-14],[3.3,-14],[3.3,7.5],[14,7.5],[14,14],[-14,14]];
  slab('Junior school orange courtyard roof',roofOutline,5.25,.3,C.orange,school,[courtyard]);
  slab('Junior school cream roof inset',roofOutline.map(([x,z])=>[x*.975,z*.975]),5.55,.075,C.cream,school,[courtyard]);
  for(const points of [roofOutline,courtyard])for(let i=0;i<points.length;i++){
    const [x,z]=points[i],[nx,nz]=points[(i+1)%points.length];sb.beam(V(x,5.75,z),V(nx,5.75,nz),.18,.26,C.orange);
  }
  for(const x of [-13.6,13.6])for(const z of [-13.5,-5,4,13.5])sb.box(x,.64,z,.33,4.7,.33,C.orange);
  for(const [x,z]of courtyard)sb.box(x,.64,z,.26,4.6,.26,C.orange);
  sb.box(-8.15,.64,-5.3,.24,3.2,10.8,C.white);sb.box(-7.98,.8,-4,.05,2.2,2.3,C.glass);
  for(const z of [-7,-3]){sb.box(-7.5,.66,z,.65,.55,2,C.orange);sb.box(-7.82,1.21,z,.12,.5,2,C.orange);}
  // The roof perimeter continues above the open lane as thin beams, with no opaque infill.
  sb.box(13.8,5.25,-3, .32,.32,22.2,C.orange);sb.box(7.7,5.25,-13.8,12.3,.32,.32,C.orange);
  sb.box(8.6,5.25,-6,10.5,.23,.23,C.orange);sb.box(8.6,5.25,1,10.5,.23,.23,C.orange);
  sb.box(-13.7,.65,0,.35,3.7,26.4,'#e5ded0');sb.box(0,.65,13.7,27.4,3.7,.38,'#e5ded0');
  for(const x of [-10.5,-4,2.5,9]){
    window(sb,x,1.15,13.95,3.8,2.25);sb.box(x-2.35,.65,14,.24,4.1,.2,C.orange);
  }
  for(const x of [-10.5,5.2]){sb.box(x,.64,14.05,3.2,.18,1.5,C.white);sb.box(x,4.3,14.3,4.5,.14,.8,C.orange);}
  sb.box(-4.9,4.1,-11.1,8.7,.68,.24,C.orange);sign('初级驾驶学校',7.5,.63,-4.9,4.48,-10.93,school,C.white);
  mesh('Junior school circular crest',new THREE.CircleGeometry(.7,24),C.orange,-4.9,5.96,-10.88,school);
  mesh('Junior school crest inset',new THREE.CircleGeometry(.42,24),C.navy,-4.9,5.96,-10.85,school);
  for(const z of [-12.5,12.5]){for(let i=0;i<21;i++)sb.box(4+i*.44,.66,z,.065,1.15,.065,C.yellow);sb.box(8.4,1.82,z,9,.1,.1,C.yellow);}
  for(const [x,z]of[[-5,-5],[-2,0],[-10,6]])person(sb,x,.66,z,[C.blue,C.yellow,'#e56665'][Math.abs(x)%3]);
  const juniorCurve=new THREE.CatmullRomCurve3([V(7,0,-11),V(11,0,-9),V(11,0,8),V(8,0,11),V(5,0,8),V(5,0,-8)],true,'catmullrom',.1);
  const roadPoints:number[][]=[];
  for(const side of [-1,1])for(let i=0;i<=120;i++){const u=side<0?i/120:1-i/120,p=juniorCurve.getPointAt(u),t=juniorCurve.getTangentAt(u);roadPoints.push([p.x+t.z*1.28*side,p.z-t.x*1.28*side]);}
  slab('Junior driving continuous practice circuit',roadPoints,.65,.04,C.dark,school);
  for(let i=0;i<80;i++){const a=juniorCurve.getPointAt(i/80),c=juniorCurve.getPointAt((i+.4)/80);a.y=c.y=.711;sb.beam(a,c,.025,.055,C.yellow);}
  for(const z of [-3,3])for(let i=0;i<4;i++)sb.box(11,.7,z+i*.25,2.25,.018,.13,C.white);
  sb.finish();
  const cars:THREE.Group[]=[];
  for(const color of [C.yellow,'#42b6cf']){
    const g=new THREE.Group();g.name='Junior driving moving car';school.add(g);const p=new Bricks(g);
    p.box(0,.15,0,1.1,.23,1.8,C.dark);p.box(0,.38,0,1.2,.38,1.9,color);p.box(0,.76,.55,1.15,.23,.7,color);
    p.box(0,.68,-.35,.86,.16,.75,C.navy);p.box(0,.85,-.7,.95,.42,.15,color);
    for(const x of [-.62,.62])for(const z of [-.58,.58]){const wheel=mesh('Junior car wheel',new THREE.CylinderGeometry(.24,.24,.14,12),C.dark,x,.3,z,g);wheel.rotation.z=Math.PI/2;}
    person(p,0,.57,-.28,C.white);p.box(0,.65,1,1,.12,.06,C.white);p.finish();cars.push(g);
  }

  // The reference hall has a stepped, shallow red roof and varied shopfronts.
  const hall=group('LEGO City clock tower hall',37,-67),h=new Bricks(hall);
  const footprint=[[-21,-13],[20,-13],[20,14],[1,14],[1,11],[-21,11]];
  slab('Clock hall cream walls',footprint,.3,7.9,'#e9dcb4',hall);
  slab('Clock hall lower red roof',footprint,8.2,.55,'#e34b38',hall);
  slab('Clock hall upper L roof',[[-21,-13],[11,-13],[11,1],[1,1],[1,11],[-21,11]],8.75,.55,'#ef6452',hall);
  for(const [outline,y]of [[footprint,8.9],[[[-21,-13],[11,-13],[11,1],[1,1],[1,11],[-21,11]],9.44]] as [number[][],number][]){
    outline.forEach(([x,z],i)=>{const [nx,nz]=outline[(i+1)%outline.length];h.beam(V(x,y,z),V(nx,y,nz),.18,.22,'#be3b31');});
  }
  h.box(-5,9.3,-7,4.5,1.5,3.4,'#b2b6ac');h.box(-5,10.8,-7,4.9,.2,3.8,'#d44334');
  for(let i=0;i<9;i++){
    const x=-18.5+i*4.3,z=x>1?14.1:11.1,color=['#e3d7ab','#839297','#dfd0a0'][i%3];
    h.box(x,.3,z,4.16,7.8,.2,color);window(h,x,4.7,z+.15,2.75,2.25);
    for(const dx of [-.8,.8]){h.box(x+dx,.65,z+.15,1.3,2.7,.15,C.navy);h.box(x+dx,.83,z+.25,1.03,2.24,.035,C.glass);}
    for(let j=0;j<9;j++)h.box(x-1.6+j*.4,3.35,z+.5,.27,.22,1.05,[C.white,C.blue,'#db5345','#7cab68'][(j+i)%4]);
    h.box(x,7.7,z+.12,4.2,.32,.4,C.navy);
  }
  const tower=h.at(-6,0,12.4);tower.box(0,.3,0,5.4,4.4,3.2,'#89989a');tower.box(0,4.7,0,4.4,7.2,3.3,'#e4c77e');tower.box(0,7,1.7,4.6,.22,.25,C.navy);
  clock(-6,9.5,14.14,1.03,hall,h);
  for(const x of [-7.2,-6,-4.8]){h.box(x,6,14.11,.82,.9,.1,C.navy);mesh('Clock tower arched green window',new THREE.CircleGeometry(.41,16,0,Math.PI),C.green,x,6.9,14.18,hall);}
  mesh('Town clock dark spire',new THREE.ConeGeometry(3.7,5.1,4),'#545d51',-6,14.45,12.4,hall).rotation.y=Math.PI/4;
  h.cylinder(-6,17,12.4,.08,1.7,'#74736a');h.box(-5.45,18,12.4,1.1,.55,.045,'#d64031');
  for(const x of [-7.7,-6,-4.3])window(h,x,.7,14.11,1.12,2.5);
  h.box(-15,3.9,13,11.5,.3,3.8,'#d54237');for(const x of [-20,-17.5,-15,-12.5,-10])h.box(x,.3,14.6,.12,3.6,.12,C.dark);
  for(let i=0;i<22;i++)h.cylinder(-20.25+i*.5,4.21,14.8,.07,.045,C.white);h.finish();

  // Two independent closed contours form a true annulus; the garden stays in its hole.
  const walk=new THREE.CatmullRomCurve3(STATION_PLAZA_LOOP.points.map(([x,z])=>V(x,0,z)),true,'catmullrom',.3);
  walk.arcLengthDivisions=800;
  function ringEdge(width:number,side:number){
    return Array.from({length:240},(_,i)=>{
      const p=walk.getPointAt(i/240),t=walk.getTangentAt(i/240);
      return [p.x+t.z*width/2*side,p.z-t.x*width/2*side];
    });
  }
  const pavementOuter=ringEdge(STATION_PLAZA_LOOP.pavementWidth,1),pavementInner=ringEdge(STATION_PLAZA_LOOP.pavementWidth,-1);
  slab('Station loop ivory pavement',pavementOuter,.275,.04,C.white,world,[pavementInner]);
  slab('Station curved promenade',ringEdge(STATION_PLAZA_LOOP.width,1),.3,STATION_PLAZA_LOOP.surfaceY-.3,C.road,world,[ringEdge(STATION_PLAZA_LOOP.width,-1)]);
  slab('Station garden ivory kerb',pavementInner,.315,.12,C.white);
  const gardenCenter=V(62,0,-23);
  const lawn=pavementInner.map(([x,z])=>[gardenCenter.x+(x-gardenCenter.x)*.94,gardenCenter.z+(z-gardenCenter.z)*.96]);
  slab('Station garden lawn',lawn,.435,.035,C.green);
  for(let i=0;i<72;i++){
    const a=walk.getPointAt(i/72),c=walk.getPointAt((i+.4)/72);a.y=c.y=STATION_PLAZA_LOOP.surfaceY+.012;
    b.beam(a,c,.022,.065,C.white);
  }
  for(const [x,z,s]of[[62,-31,1.3],[62,-21,1],[61,-13,.9],[65,-27,.8]]){
    b.cylinder(x,.49,z,.14,2.1*s,'#9e9464');
    for(let j=0;j<7;j++){const a=j*2.4;mesh('Station garden clustered tree',new THREE.IcosahedronGeometry((1.3-j*.055)*s,2),j%2?'#79ae51':'#8cbb5d',x+Math.cos(a)*.5*s,2.6*s+(j%3)*.5*s,z+Math.sin(a)*.5*s);}
  }
  for(const [x,z]of[[48,-34],[48,-15],[67,-33],[67,-17],[65,3.5],[84,4.5],[58,5]]){
    b.cylinder(x,.35,z,.07,3.9,C.white);mesh('Station plaza globe lamp',new THREE.SphereGeometry(.25,10,8),'#fff4c7',x,4.45,z);
  }
  for(const [x,z]of[[58.4,-27],[58.4,-20]]){
    b.box(x,.47,z,2,.08,3.2,C.white);
    for(const dz of [-1.2,1.2])b.box(x,.55,z+dz,.12,1.6,.12,C.white);
    b.box(x,2.15,z,1.6,.15,3,C.white);b.box(x,2.3,z,1.3,.035,2.65,C.dark);
  }
  for(const [i,x,z]of[[0,70,-4],[1,71,-5],[2,68,-34],[3,50,-11],[4,86,4],[5,82,4]])person(b,x,.4,z,[C.blue,'#e16854',C.yellow][i%3]);
  b.finish();
  markAnimated(...cars);
  return {world,update:(time:number)=>cars.forEach((car,i)=>{const u=(time*.000038+i*.5)%1,p=juniorCurve.getPointAt(u),t=juniorCurve.getTangentAt(u);car.position.set(p.x,.72,p.z);car.rotation.y=Math.atan2(t.x,t.z);})};
}
