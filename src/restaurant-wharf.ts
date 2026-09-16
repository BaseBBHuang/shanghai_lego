import * as THREE from 'three';
import { Bricks } from './bricks';
import { CREATIVE_WORLD, createCreativeRiverCurve } from './creative-world';
import { frontLakeWidening } from './lakefront';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = {
  green: '#299b47', darkGreen: '#17753c', lime: '#67c844', red: '#e44935',
  roof: '#f3df9b', cream: '#fff1d4', white: '#f6f4e8', gray: '#b9bfba',
  blue: '#187dbb', sky: '#9dcfdc', orange: '#ef9828', yellow: '#f6d652',
  grass: '#84b84a', pink: '#e9b4d2', aqua: '#a6dcd5', purple: '#b79acf',
};

export const RESTAURANT_WHARF = {
  restaurant: [-82, 0, -34.8], restaurantScale: [.95, 1, .62],
  wharf: [-59, 0, -60.5], wharfScale: [.95, 1, .68], wharfYaw: -.18,
  restaurantTarget: [-46, 8, -45], wharfTarget: [-60, 3, -59],
} as const;

/** Restaurant and boat station on the outer bank, northwest of the open theatre. */
export function createRestaurantWharf() {
  const world = new THREE.Group(); world.name = 'Restaurant and river wharf'; world.position.y = .55;
  const bricks = new Bricks(world);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = world) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .45 }));
    const object = new THREE.Mesh(geometry, materials.get(color)!);
    object.name = name; object.position.set(x, y, z); object.castShadow = true; object.receiveShadow = true; parent.add(object);
    return object;
  }
  function slab(name: string, points: number[][], bottom: number, height: number, color: string, parent = world) {
    const shape = new THREE.Shape(); points.forEach(([x,z],i) => i ? shape.lineTo(x,-z) : shape.moveTo(x,-z)); shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false }); geometry.rotateX(-Math.PI / 2);
    return mesh(name, geometry, color, 0, bottom, 0, parent);
  }
  function sign(name: string, text: string, width: number, height: number, x: number, y: number, z: number, parent = world, color = '#267b9e') {
    const canvas = document.createElement('canvas'); canvas.width = text.length===1?256:1024; canvas.height = Math.round(canvas.width*height/width);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    const draw = () => {
      const ctx = canvas.getContext('2d')!; ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle = color;
      ctx.font = `900 ${canvas.height*.77}px "PingFang SC", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text,canvas.width/2,canvas.height*.53,canvas.width*.96); texture.needsUpdate = true;
    };
    draw(); void document.fonts.load('900 130px "PingFang SC"').then(draw, () => {});
    const object = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide, toneMapped: false }));
    object.name = name; object.position.set(x,y,z); parent.add(object); return object;
  }
  function person(b: Bricks, x: number, y: number, z: number, color: string, yaw = 0) {
    const p = b.at(x,y,z,yaw,.38);
    for (const dx of [-.35,.35]) p.box(dx,0,0,.58,1.15,.75,C.blue);
    p.box(0,1.15,0,1.4,1.3,.85,color); p.cylinder(0,2.45,0,.5,.83,C.yellow);
    for (const dx of [-.9,.9]) p.box(dx,1.25,.15,.4,1,.5,color);
  }

  // Derive the curved edge from the same centreline and bay widening as the water.
  const river=createCreativeRiverCurve();
  const bank: {point:THREE.Vector3;outward:THREE.Vector3}[]=[];
  for(let i=0;i<1800;i++) {
    const u=i/1800,p=river.getPointAt(u);
    if(p.x>-40)continue;
    const outward=V().crossVectors(river.getTangentAt(u),V(0,1,0)).normalize().negate();
    p.addScaledVector(outward,4.72+frontLakeWidening(p.x,p.z));p.z+=CREATIVE_WORLD.z;
    if(p.z>=-78.5&&p.z<-59)bank.push({point:p,outward});
  }
  bank.sort((a,b)=>a.point.z-b.point.z);
  const riverEdge=bank.map(({point})=>[point.x,point.z]);
  // Keep the established forecourt outline; the water now ends at the city lagoon.
  const westBankCurve=new THREE.CatmullRomCurve3([V(-72,0,-88),V(-88,0,-79),V(-104,0,-64),V(-113,0,-42),V(-121,0,-16),V(-133,0,1),V(-140,0,7)]);
  const westRiver=new THREE.CatmullRomCurve3([V(-72,0,-88),V(-88,0,-79),V(-101,0,-69),V(-108,0,-66.5)]);
  const westBank:number[][]=[];
  for(let i=0;i<=180;i++) {
    const u=i/180,p=westBankCurve.getPointAt(u),t=westBankCurve.getTangentAt(u);
    if(p.x>-83)continue;
    const normal=V(t.z,0,-t.x).normalize();p.addScaledVector(normal,4.85);westBank.push([p.x,p.z]);
  }
  function westRiverRibbon(name:string,halfWidth:number,y:number,color:string) {
    const vertices:number[]=[],indices:number[]=[];
    for(let i=0;i<=240;i++) {
      const u=i/240,p=westRiver.getPointAt(u),t=westRiver.getTangentAt(u),normal=V(t.z,0,-t.x).normalize();
      for(const side of [-1,1])vertices.push(p.x+normal.x*halfWidth*side,y,p.z+normal.z*halfWidth*side);
      if(i<240)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    const object=mesh(name,geometry,color);object.material.side=THREE.DoubleSide;return object;
  }
  westRiverRibbon('West riverbank',5.35,.11,'#83b763');
  const westWater=westRiverRibbon('Restaurant western river branch',4.4,.185,'#32a9d3');
  westWater.material=new THREE.MeshPhysicalMaterial({color:'#32a9d3',roughness:.25,metalness:.08,clearcoat:.4,side:THREE.DoubleSide});
  for(let i=1;i<50;i++) {
    const p=westRiver.getPointAt(i/50),t=westRiver.getTangentAt(i/50),a=p.clone().addScaledVector(t,-.7),b=p.clone().addScaledVector(t,.9);
    a.y=b.y=.22;bricks.beam(a,b,.025,.065,'#9cdeec');
  }
  slab('Restaurant woodland lawn', [...riverEdge,[-40,-50],[-58,-39],[-59,2],[-107,9],[-133,10],...westBank.slice().reverse()], -.1,.18,C.grass);
  slab('Restaurant and wharf pedestrian plaza', [...riverEdge,[-39,-52],[-41,-43],[-60,-40],[-62,-17],[-72,-17],[-75,-22],[-103,-22],[-108,-36],[-99,-57],[-87,-68],...westBank.slice(0,26).reverse()], .09,.17,C.cream);
  slab('Theatre restaurant connecting walk', [[-77,-29],[-62,-36],[-57,-35],[-57,-19],[-66,-14],[-76,-19]], .1,.17,C.cream);

  const restaurant = new THREE.Group(); restaurant.name = 'Green crocodile restaurant'; restaurant.position.set(...RESTAURANT_WHARF.restaurant); restaurant.scale.set(...RESTAURANT_WHARF.restaurantScale); world.add(restaurant);
  const r = new Bricks(restaurant);
  r.box(0,.27,0,36.8,.35,38.8,'#c7c3a1');
  // Four walls leave an actual recessed doorway at the southeast corner.
  r.box(0,.62,0,35.4,.06,37.4,'#d7d1b2');
  r.box(0,.62,-18.7,36,7.9,.6,C.green);
  for(const x of [-17.7,17.7]) r.box(x,.62,0,.6,7.9,38,C.green);
  r.box(-3.4,.62,18.7,29.2,7.9,.6,C.green);
  r.box(16.6,.62,18.7,2.8,7.9,.6,C.green);
  r.box(13.2,4.2,18.7,4,4.32,.6,C.green);
  for(const x of [-10,0,10])for(const z of [-10,0,10]) {
    r.cylinder(x,.68,z,.13,1.35,C.gray);r.cylinder(x,2.03,z,1.2,.16,C.roof);
    for(const dx of [-1.65,1.65]) {r.box(x+dx,.68,z,.6,.85,.6,C.red);r.box(x+dx,1.53,z-.3,.6,.6,.12,C.red);}
  }
  r.box(0,.63,-19.06,36,.72,.18,C.red);
  r.box(-3.4,.63,19.06,29.2,.72,.18,C.red);r.box(16.6,.63,19.06,2.8,.72,.18,C.red);
  for (const x of [-18.06,18.06]) {
    r.box(x,.63,0,.18,.72,38,C.red);
    for (const z of [-18.7,-9.5,0,9.5,18.7]) r.box(x,1.35,z,.2,7.15,.28,C.darkGreen);
  }
  for (const x of [-17.7,-8.8,0,8.8,17.7]) r.box(x,1.35,19.08,.28,7.15,.2,C.darkGreen);
  // Pale, smooth flat roof inside a continuous raised red coping.
  mesh('Restaurant pale flat roof',new THREE.BoxGeometry(36.7,.42,38.7),C.roof,0,8.64,0,restaurant);
  for (const z of [-19.4,19.4]) r.box(0,8.6,z,37.5,.95,.65,C.red);
  for (const x of [-18.4,18.4]) r.box(x,8.6,0,.65,.95,38.8,C.red);
  r.box(0,8.87,0,35.7,.04,37.65,'#f5e4aa');

  function pointedWindow(x: number, z: number, yaw: number) {
    const window = new THREE.Group(); window.name = 'Restaurant pointed arch window'; window.position.set(x,2.45,z); window.rotation.y = yaw; restaurant.add(window);
    const outline = new THREE.Shape(); outline.moveTo(-1.5,0); outline.lineTo(1.5,0); outline.quadraticCurveTo(1.05,1.6,0,2.8); outline.quadraticCurveTo(-1.05,1.6,-1.5,0);
    mesh('Pale yellow pointed window surround',new THREE.ExtrudeGeometry(outline,{depth:.16,bevelEnabled:false}),C.roof,0,0,0,window);
    const glass = mesh('White pointed window glazing',new THREE.ShapeGeometry(outline), '#e3f1e5',0,.19,.17,window); glass.scale.set(.76,.78,1);
    const b = new Bricks(window); b.box(0,-.04,.05,3.3,.2,.38,C.roof); b.finish();
  }
  for (const x of [-13.2,-5.8,1.6]) pointedWindow(x,19.13,0);
  for (const z of [-13,-5,3,11]) pointedWindow(18.13,z,Math.PI/2);
  for (const z of [-12,0,12]) pointedWindow(-18.13,z,-Math.PI/2);

  // Stepped green crest and small red spikes run along the rear roof edge.
  const crest = new THREE.Group(); crest.name = 'Restaurant stepped green parapet'; crest.position.set(0,8.95,-18.8); restaurant.add(crest);
  const cb = new Bricks(crest);
  for (let i=0;i<15;i++) {
    const x=(i-7)*2.35, h=1.15+(7-Math.abs(i-7))*.38;
    cb.box(x,0,0,2.38,h,.78,C.green); cb.box(x,h,0,2.42,.24,1,C.red);
    if (i%2===0) mesh('Red parapet spike',new THREE.ConeGeometry(.43,.92,4),C.red,x,h+.68,0,crest).rotation.y=Math.PI/4;
  }
  cb.finish();
  r.finish();

  // A blocky crocodile forms the entrance: the opening is between the apron sides.
  const chef = new THREE.Group(); chef.name = 'Crocodile chef entrance'; chef.position.set(13.2,.28,21.15); restaurant.add(chef);
  const c = new Bricks(chef);
  c.box(0,0,.4,8.2,.27,6.9,C.white);
  for (let i=0;i<3;i++) c.box(0,.1+i*.18,3.8-i*.55,5.9,.18,1.2,C.white);
  for (const x of [-2.72,2.72]) { c.box(x,.27,0,1.45,3.4,3.1,C.white); c.box(x,3.67,0,1.65,1.6,3.3,C.green); }
  c.box(0,3.65,0,6.9,1.05,3.3,C.white);
  c.box(0,4.7,-.3,6.45,3.4,3.2,C.green);
  c.box(0,5.15,2,7.7,1.6,4.6,C.darkGreen);
  c.box(0,5.72,2.1,7.9,1.4,4.8,C.green);
  c.box(0,7.12,1.9,6.95,.52,4.35,C.lime);
  for (const x of [-2.45,2.45]) {
    c.box(x,7.45,3.12,1.2,.62,1.1,C.green); c.box(x,7.91,3.26,.39,.18,.35,C.darkGreen);
    c.box(x*.88,7.8,-.15,2.35,2.95,2.6,C.green);
    const eye=mesh('Chef white eye',new THREE.SphereGeometry(1.12,24,16),C.white,x*.7,9.07,1.3,chef); eye.scale.set(.85,1.05,.5);
    const pupil=mesh('Chef eye pupil',new THREE.SphereGeometry(.48,16,10),'#233a2d',x*.7+.1,9.12,1.82,chef); pupil.scale.set(.7,1,.32);
    mesh('Chef eye highlight',new THREE.SphereGeometry(.14,10,8),C.white,x*.7+.19,9.29,1.97,chef);
  }
  c.box(0,5.5,4.43,6.6,.17,.12,'#255d36');
  for (const x of [-2.8,2.8]) c.box(x,5.25,4.4,.35,.47,.25,C.white);
  for (const x of [-3.9,3.9]) {
    c.beam(V(x*.7,5.65,-.2),V(x*1.24,4.7,1.15),1.2,1.2,C.green);
    c.box(x*1.24,3.85,1.15,1.7,1.45,1.6,C.green);
  }
  c.box(0,4.9,1.5,1.35,.5,.2,C.red);
  c.box(-.75,4.82,1.5,.35,.9,.2,C.red); c.box(.75,4.82,1.5,.35,.9,.2,C.red);
  // Tall cylindrical toque, with individual vertical pleats and a rounded top lip.
  c.cylinder(0,10.15,-.38,2.9,.55,C.white);
  c.cylinder(0,10.7,-.38,3,3.35,'#e1e4da');
  for (let i=0;i<18;i++) {
    const a=i*Math.PI/9; c.cylinder(Math.sin(a)*2.86,10.85,-.38+Math.cos(a)*2.86,.25,3.15,C.white);
  }
  c.cylinder(0,13.92,-.38,3.12,.46,C.white);
  c.cylinder(0,14.38,-.38,2.86,.18,C.white);
  // Fork and spatula stand on green plinths, separate from the door opening.
  for (const side of [-1,1]) {
    const u=c.at(side*5.25,0,1.55,side*.12);
    u.box(0,.27,0,1.8,1.05,1.8,C.green); u.cylinder(0,1.32,0,.31,5.45,'#a67b3d');
    u.box(0,6.77,0,.43,1.45,.32,'#d7ddd7');
    if (side<0) {
      u.box(0,8.05,0,2.45,.8,.35,C.white);
      for (const x of [-1,-.33,.33,1]) u.beam(V(x,8.4,0),V(x*1.2,10.5,0),.29,.35,C.white);
    } else {
      u.box(0,8.05,0,2.35,3.55,.35,C.white);
      for (const x of [-.65,0,.65]) u.box(x,8.75,.181,.24,2.1,.025,'#abb8af');
    }
  }
  c.finish();
  sign('Restaurant entrance lettering','餐 厅',3.5,.9,0,4.17,1.72,chef,C.darkGreen);

  // Three overlapping flat canopies step back toward the water. All posts remain ashore.
  const wharf = new THREE.Group(); wharf.name = 'Three canopy river boat station'; wharf.position.set(...RESTAURANT_WHARF.wharf); wharf.rotation.y=RESTAURANT_WHARF.wharfYaw; wharf.scale.set(...RESTAURANT_WHARF.wharfScale); world.add(wharf);
  const w = new Bricks(wharf);
  w.box(0,.27,0,22.5,.2,19.6,'#d5d8bb'); w.box(0,.47,0,21.9,.04,19,C.cream);
  const canopySpecs = [
    {name:'Green wharf canopy',x:1.8,z:-4.6,width:20,depth:9.7,y:6.2,edge:C.green,fill:'#b9dc9c'},
    {name:'Orange wharf canopy',x:-1.3,z:-.7,width:22,depth:10.8,y:6.7,edge:C.orange,fill:'#f5d39d'},
    {name:'Blue wharf canopy',x:2,z:4.2,width:19.5,depth:9.7,y:7.2,edge:C.blue,fill:C.sky},
  ];
  for (const s of canopySpecs) {
    const group = new THREE.Group(); group.name=s.name; group.position.set(s.x,0,s.z); wharf.add(group);
    const b = new Bricks(group);
    for (const x of [-s.width/2+.55,s.width/2-.55]) for (const z of [-s.depth/2+.55,s.depth/2-.55]) {
      b.box(x,.51,z,.31,s.y-.51,.31,'#d3d8c9'); b.box(x,.51,z,.58,.25,.58,C.gray);
    }
    b.box(0,s.y,0,s.width,.32,s.depth,s.edge); b.box(0,s.y+.32,0,s.width-.48,.07,s.depth-.48,s.fill);
    for (const x of [-s.width/2+.1,s.width/2-.1]) b.box(x,s.y+.32,0,.2,.26,s.depth,s.edge);
    for (const z of [-s.depth/2+.1,s.depth/2-.1]) b.box(0,s.y+.32,z,s.width,.26,.2,s.edge);
    if(s.edge===C.blue) {
      for(let i=0;i<19;i++) for(const z of [-s.depth/2,s.depth/2]) b.cylinder(-9+i,7.52,z,.28,.22,C.blue);
      for(let i=1;i<9;i++) for(const x of [-s.width/2,s.width/2]) b.cylinder(x,7.52,-4.85+i,.28,.22,C.blue);
    }
    b.finish();
  }
  // Red entrance portal with an orange slatted awning.
  const portal=w.at(0,0,-1.2);
  for (const x of [-4.1,4.1]) portal.box(x,.51,10.7,.78,7.7,.78,C.red);
  portal.box(0,7.68,10.7,10.2,.57,1.2,C.orange); portal.box(0,8.25,10.25,10.8,.23,3.4,C.orange);
  for(let i=0;i<15;i++) portal.box(-4.95+i*.71,8.48,10.25,.36,.21,3.4,'#f8bb50');
  portal.box(0,6.34,10.75,7.5,1.12,.14,C.white);
  sign('River boat station sign','乐高乐园游船',7.1,.83,0,6.9,9.65,wharf);
  // Open switchback queue: alternating gaps lead to the boarding edge.
  for(let row=0;row<4;row++) {
    const z=6.5-row*3;
    for(let i=0;i<7;i++) { const x=-7+i*2.2; w.cylinder(x,.51,z,.07,1.36,C.blue); }
    for(const y of [1.17,1.86]) w.beam(V(-7,y,z),V(6.2,y,z),.09,.09,C.blue);
    if(row<3) { const x=row%2?-7:6.2; for(const y of [1.17,1.86]) w.beam(V(x,y,z),V(x,y,z-3),.09,.09,C.blue); }
  }
  // Short landing ends at the outer riverbank, clear of the boat centreline.
  w.box(0,.4,-10.4,19,.19,2.4,'#c0af83');
  for (let i=0;i<30;i++) w.box(-9+i*.62,.6,-10.4,.065,.035,2.4,'#e1d4b0');
  for (const x of [-8.7,8.7]) { w.cylinder(x,.15,-11.35,.18,1.6,C.white); w.cylinder(x,1.75,-11.35,.24,.17,C.blue); }
  for (const [x,z] of [[-4,4],[-2,4],[2,1],[3,-2],[-4,-4],[1,-4]]) person(w,x,.52,z,[C.red,C.orange,C.white][Math.abs(x)%3]);
  w.finish();

  // Playful brick-built riverside sculpture and the small curved park sign.
  const sculpture = new THREE.Group(); sculpture.name = 'Colorful wharf sculpture'; sculpture.position.set(-77,.27,-70.5); sculpture.rotation.y=-.08; sculpture.scale.setScalar(.82); world.add(sculpture);
  const s = new Bricks(sculpture);
  s.box(0,0,0,5.2,.28,4.3,C.green);
  for (const [x,y,z,nx,nz,color] of [[0,.28,0,2,1,C.blue],[-1,1.3,0,1,1,C.pink],[1,2,0,1,1,C.yellow],[0,3.2,0,1,1,C.lime],[.4,4.4,0,1,1,C.orange]] as const) s.brick(x,y,z,nx,nz,color,1.15);
  s.cylinder(0,5.55,0,.7,.6,C.yellow); s.cylinder(0,6.15,0,.5,.45,C.red);
  for(const side of [-1,1]) {
    s.beam(V(side,3.7,0),V(side*3.3,4.9,0),.42,.48,side<0?C.blue:C.green);
    s.box(side*3.3,4.75,0,.5,2,.5,side<0?C.red:C.orange);
    s.cylinder(side*3.3,6.75,0,.43,.35,C.yellow);
  }
  const wheel=mesh('Sculpture toy wheel',new THREE.TorusGeometry(.94,.22,8,24),C.blue,0,1.75,1.16,sculpture);
  wheel.rotation.z=.3;
  const signShape = new THREE.Shape(); signShape.moveTo(-4.8,0);signShape.lineTo(4.8,0);signShape.lineTo(4.8,2);signShape.quadraticCurveTo(0,3.65,-4.8,2);signShape.closePath();
  mesh('Curved riverside sign',new THREE.ExtrudeGeometry(signShape,{depth:.2,bevelEnabled:false}),C.white,0,7.3,-.5,sculpture);
  const chars=['奇','趣','积','木','城'];
  chars.forEach((char,i)=>sign('Colorful park sign letter',char,1.4,1.8,(i-2)*1.65,8.65,-.27,sculpture,[C.green,C.purple,C.blue,C.red,C.aqua][i]));
  for(const x of [-3.5,3.5]) s.box(x,0,-.55,.19,7.8,.19,C.gray);
  s.finish();

  // An eight-unit lane continues through the gateway, between the restaurant and
  // boat station, then opens into the theatre plaza. The restaurant's front stays
  // in place while its rear wall steps back to provide clearance around the bend.
  const roadCurve = new THREE.CatmullRomCurve3([V(-124,0,5),V(-109,0,-14),V(-103.5,0,-36),V(-99,0,-53),V(-87,0,-64),V(-77,0,-63),V(-78,0,-55.5),V(-73,0,-51.4),V(-67,0,-51.4),V(-60,0,-49),V(-53,0,-46)]);
  function roadRibbon(name: string, width: number, y: number, color: string) {
    const points:number[][]=[];
    for(const side of [-1,1]) for(let i=0;i<=120;i++) {
      const u=side<0?i/120:1-i/120,p=roadCurve.getPointAt(u),t=roadCurve.getTangentAt(u);
      points.push([p.x+t.z*width/2*side,p.z-t.x*width/2*side]);
    }
    const surface=slab(name,points,y,.055,color);
    surface.userData.width=width;
    surface.userData.centerline=Array.from({length:121},(_,i)=>roadCurve.getPointAt(i/120).toArray());
  }
  roadRibbon('Restaurant road sidewalks',10.5,.19,C.cream); roadRibbon('Curving road behind restaurant',8,.25,'#bdbba8');
  const roadDashes=Math.ceil(roadCurve.getLength()/2.4);
  for(let i=0;i<roadDashes;i++) {
    const u=i/roadDashes,a=roadCurve.getPointAt(u),b=roadCurve.getPointAt(Math.min(1,u+.4/roadDashes));a.y=b.y=.312;bricks.beam(a,b,.04,.12,C.white);
  }

  // Orange character pillars mark the road at the north end of the restaurant.
  function gatePillar(x:number,z:number,yaw:number) {
    const group=new THREE.Group(); group.name='Orange garden gateway pillar';group.position.set(x,.27,z);group.rotation.y=yaw;world.add(group);
    const b=new Bricks(group);
    b.box(0,0,0,3.8,.38,3.8,'#aaa5ad');b.box(0,.38,0,3.3,.5,3.3,'#b9b3bd');b.box(0,.88,0,2.55,8.8,2.55,C.orange);
    b.box(0,9.68,0,2.9,.34,2.9,C.green);
    mesh('Green gateway pyramid cap',new THREE.ConeGeometry(2.2,1.05,4),C.green,0,10.48,0,group).rotation.y=Math.PI/4;
    b.cylinder(0,11,0,.43,.46,C.green);
    // Stylised black minifigure motif, built into the orange pillar face.
    for(const face of [0,Math.PI/2,Math.PI]) {
      const p=b.at(0,0,0,face);
      p.box(0,5.7,1.295,.7,1.2,.06,'#273a28');p.box(0,7,1.295,.72,.7,.06,'#273a28');
      p.beam(V(-.36,6.5,1.3),V(-.83,7.02,1.3),.23,.07,'#273a28');p.beam(V(.36,6.5,1.3),V(.8,6.1,1.3),.23,.07,'#273a28');
      p.box(-.28,4.55,1.3,.27,1.15,.07,'#273a28');p.box(.28,4.55,1.3,.27,1.15,.07,'#273a28');
      for(const [px,py] of [[-.65,2.6],[.72,3.1],[-.8,8.3]]) p.box(px,py,1.3,.33,.42,.07,C.darkGreen);
    }
    b.finish();
  }
  gatePillar(-87,-70,-.08); gatePillar(-87,-58,-.08);
  for(const z of [-70,-58]) {
    const x=-91.2;
    bricks.box(x,.27,z,5.2,.55,2.3,'#afaab5');bricks.box(x,1.8,z,4.8,2.3,.18,C.white);
    for(const dx of [-1.8,1.8]) bricks.box(x+dx,.82,z,.14,1,.14,C.gray);
    sign('Gateway welcome board','LEGOLAND',4.4,1.5,x,3,z+.12);
  }

  function shelter(x:number,z:number,yaw=0) {
    const b=bricks.at(x,.28,z,yaw);
    for(const dx of [-3.7,3.7])for(const dz of [-1,1])b.box(dx,0,dz,.15,3.1,.15,C.white);
    b.box(0,3.1,0,8.1,.17,2.9,C.white);
    for(let i=0;i<4;i++)b.box((i-1.5)*1.95,3.27,0,1.84,.07,2.6,[C.aqua,C.pink,C.purple,C.aqua][i]);
    b.box(0,.25,.7,6.8,.5,.65,'#c9cbb5');
  }
  shelter(-60,-37,Math.PI/2);shelter(-42,-57,-.18);shelter(-72,-16,Math.PI/2-.15);

  // Scattered pastel tile clusters follow the promenade rather than covering the lawn.
  for(let i=0;i<bank.length;i+=8) {
    const {point,outward}=bank[i];
    if(point.z<-67||point.x<-43)continue;
    const p=point.clone().addScaledVector(outward,3);
    for(let j=0;j<3;j++)if((i+j)%4!==0)bricks.box(p.x+outward.x*j*1.1,.27,p.z+outward.z*j*1.1,1.04,.025,1.04,[C.aqua,'#dce599',C.pink,C.purple][(i+j)%4]);
  }
  for(let i=0;i<17;i++) {
    const x=-73+i*2.1,z=-48+(i%3)*1.1;
    if (x < -48) continue;
    for(let j=0;j<3;j++)if((i+j)%4)bricks.box(x,.28,z+j*1.05,1,.025,1,[C.aqua,C.pink,'#e4e8a6'][i%3]);
  }
  for(const [x,z] of [[-65,-20],[-61.5,-30],[-74,-47],[-41,-50],[-47,-43],[-83,-55.5],[-97,-48],[-101,-26],[-94,-19],[-111,-30],[-121,-10]]) {
    bricks.cylinder(x,.28,z,.12,5.7,C.white);bricks.cylinder(x,5.98,z,.37,.2,C.white);
    mesh('White garden globe lamp',new THREE.SphereGeometry(.4,12,8),'#fff8c9',x,6.37,z);
  }

  // Reuse one foliage geometry for the dense woodland around the restaurant.
  const foliage: {matrix:THREE.Matrix4;color:string}[]=[];
  function tree(x:number,z:number,scale=1,conifer=false) {
    const b=bricks.at(x,.12,z,0,scale);b.cylinder(0,0,0,.17,2.7,'#aaa070');
    if(conifer) {
      for(let i=0;i<3;i++)mesh('Restaurant garden cypress',new THREE.ConeGeometry((1.45-i*.28)*scale,3.6*scale,9),i%2?'#68a945':'#78b84a',x,(3+i*.9)*scale,z);
    } else for(const [dx,y,dz,r] of [[0,3.7,0,1.9],[-1,3.6,.2,1.25],[.8,4.5,.1,1.3],[.1,5,-.2,1.25]]) {
      foliage.push({matrix:new THREE.Matrix4().compose(V(x+dx*scale,y*scale,z+dz*scale),new THREE.Quaternion(),V(r*scale,r*scale*1.12,r*scale)),color:y>4?'#81b94a':'#67a544'});
    }
  }
  for(let row=0;row<4;row++) for(let i=0;i<8;i++) {
    const x=-103+i*4.5+(row%2)*1.1,z=-14+row*4.7;
    if(x>-73&&z<-4)continue;
    tree(x,z,.85+(i*7+row*3)%5*.1,(i+row)%5===0);
  }
  for(const [x,z,s,c] of [[-101,-20,.9,1],[-96,-19,1.05,0],[-87,-18,1.1,0],[-79,-17,.8,1],[-69,-13,.85,0],[-69,-71,.7,1],[-81,-74,.8,1],[-84,-73,.8,0],[-111,-19,.8,1],[-108,-6,1,0],[-119,1,1,0]]) tree(x,z,s,Boolean(c));
  const crownGeometry=new THREE.IcosahedronGeometry(1,1);
  for(const color of ['#81b94a','#67a544']) {
    const entries=foliage.filter(entry=>entry.color===color),object=new THREE.InstancedMesh(crownGeometry,new THREE.MeshStandardMaterial({color,roughness:.8}),entries.length);
    entries.forEach((entry,i)=>object.setMatrixAt(i,entry.matrix));object.name='Restaurant woodland foliage';object.castShadow=true;object.receiveShadow=true;world.add(object);
  }
  for(const [i,x,z] of [[0,-69,-18],[1,-67,-19],[2,-64,-39],[3,-68,-48],[4,-56,-47],[5,-58,-51],[6,-55,-50],[7,-48,-48],[8,-88,-64],[9,-90,-64],[10,-100,-42],[11,-43,-46],[12,-79,-23],[13,-78,-22],[14,-74,-62],[15,-45,-57]]) person(bricks,x,.28,z,[C.red,C.white,C.blue,C.orange][i%4],i*.8);
  bricks.finish();
  return {world,update:(_time:number)=>{}};
}
