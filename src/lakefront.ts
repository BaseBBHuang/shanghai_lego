import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { overlapsTheater } from './layout';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = {
  cream: '#fff0d1', white: '#f7f4e6', stone: '#d8d7b7', grass: '#8ab54b',
  leaf: '#66a844', lime: '#89bc4a', blue: '#309ccc', aqua: '#99d8d3',
  yellow: '#f2d645', red: '#dd4538', pink: '#eab4d5', purple: '#ba91c8', green: '#348b43',
};
export const LAKEFRONT = { center: [0, 4, -57], roundel: [-5, -27] } as const;
const FRONT_BRIDGES = [
  { name: 'Left bridge to lakeside plaza', ax: -13, az: -74, bx: -40, bz: -52.5 },
  { name: 'Right bridge to lakeside plaza', ax: 13, az: -74, bx: 40, bz: -52.5 },
];
export function overlapsFrontBridge(x: number, z: number, padding = 0) {
  return FRONT_BRIDGES.some(({ ax,az,bx,bz }) => {
    const dx=bx-ax,dz=bz-az,t=THREE.MathUtils.clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
    return Math.hypot(x-ax-t*dx,z-az-t*dz)<2.45+padding;
  });
}

/** Extra width on the outer bank; the lake and river remain one continuous water mesh. */
export function frontLakeWidening(x: number, z: number) {
  if (z < 35) return 0;
  const knots = [[0, 18], [9, 18], [17, 15], [24, 12], [32, 7], [42, 0]];
  const ax = Math.abs(x);
  for (let i = 1; i < knots.length; i++) {
    const [end, width] = knots[i], [start, previous] = knots[i - 1];
    if (ax <= end) return THREE.MathUtils.lerp(previous, width, (ax - start) / (end - start)) * Math.min(1, (z - 35) / 6);
  }
  return 0;
}

export function createLakefront() {
  const world = new THREE.Group(); world.name = 'Creative World lakefront garden'; world.position.y = .55;
  const bricks = new Bricks(world);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = world) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .48 }));
    const object = new THREE.Mesh(geometry, materials.get(color)!); object.name = name;
    object.position.set(x, y, z); object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
  }
  function slab(name: string, points: number[][], bottom: number, height: number, color: string, parent = world) {
    const shape = new THREE.Shape(); points.forEach(([x,z],i) => i ? shape.lineTo(x,-z) : shape.moveTo(x,-z)); shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false }); geometry.rotateX(-Math.PI / 2);
    return mesh(name, geometry, color, 0, bottom, 0, parent);
  }
  function arcBand(name: string, inner: number, outer: number, start: number, end: number, y: number, color: string) {
    const points: number[][] = [];
    for (let i = 0; i <= 60; i++) { const a = THREE.MathUtils.lerp(start,end,i/60); points.push([-5+Math.cos(a)*outer,-27-Math.sin(a)*outer]); }
    for (let i = 60; i >= 0; i--) { const a = THREE.MathUtils.lerp(start,end,i/60); points.push([-5+Math.cos(a)*inner,-27-Math.sin(a)*inner]); }
    return slab(name,points,y,.06,color);
  }
  function person(b: Bricks, x: number, y: number, z: number, color: string, yaw = 0) {
    const p = b.at(x,y,z,yaw,.38);
    for (const dx of [-.34,.34]) p.box(dx,0,0,.56,1.1,.7,'#365c94');
    p.box(0,1.1,0,1.35,1.3,.85,color); p.cylinder(0,2.4,0,.5,.8,C.yellow);
    for (const dx of [-.86,.86]) p.box(dx,1.24,.1,.38,1,.46,color);
  }
  function tree(x: number,z: number,scale = 1,conifer = false) {
    if (overlapsTheater(x,z,1.5*scale)) return;
    const group = new THREE.Group(); group.name = conifer ? 'Lakefront cypress' : 'Lakefront broadleaf tree'; group.position.set(x,.32,z); group.scale.setScalar(scale); world.add(group);
    const b = new Bricks(group); b.cylinder(0,0,0,.16,2.6,'#a59560');
    if (conifer) {
      for (let i = 0; i < 4; i++) mesh('Layered cypress foliage',new THREE.ConeGeometry(1.55-i*.29,3.7,10),i%2?C.leaf:C.lime,0,2.9+i*.86,0,group);
    } else {
      for (const [dx,y,dz,r] of [[0,3.8,0,1.85],[-1,3.4,.35,1.15],[.8,4.3,.15,1.3],[.1,5,-.3,1.2]]) {
        const crown = mesh('Clustered lakefront foliage',new THREE.IcosahedronGeometry(r,2),y>4?C.lime:C.leaf,dx,y,dz,group); crown.scale.y = 1.13;
      }
    }
    b.finish();
  }
  function canopy(name: string, x: number, z: number, yaw: number, length = 8) {
    const group = new THREE.Group(); group.name = name; group.position.set(x,.34,z); group.rotation.y = yaw; world.add(group);
    const b = new Bricks(group);
    for (const dx of [-length/2+.3,length/2-.3]) for (const dz of [-1.05,1.05]) b.box(dx,0,dz,.16,3.3,.16,C.white);
    b.box(0,3.3,0,length,.18,3.15,C.white);
    for (let i=0;i<4;i++) b.box((i-1.5)*length/4,3.48,0,length/4-.12,.07,2.8,[C.aqua,C.pink,C.purple,C.aqua][i]);
    b.box(0,.26,.62,length-.8,.45,.65,C.stone); b.finish();
  }

  // Broad, chamfered steps descend from the entrance to the central fountain line.
  for (let i=0;i<5;i++) {
    const front=-69.8-i*.8,half=13.2-i*.16;
    slab('Entrance waterfront step', [[-half,-79.2],[half,-79.2],[half,front-1.55],[half-2.2,front],[-half+2.2,front],[-half,front-1.55]], .2+i*.24,.24,i%2?C.cream:C.white);
    const edge=[V(-half,.454+i*.24,front-1.55),V(-half+2.2,.454+i*.24,front),V(half-2.2,.454+i*.24,front),V(half,.454+i*.24,front-1.55)];
    for(let j=0;j<edge.length-1;j++) bricks.beam(edge[j],edge[j+1],.055,.055,'#c6cbbb');
  }
  slab('Entrance forecourt landing',[[-12.55,-79.2],[12.55,-79.2],[12.55,-74.6],[10.35,-73],[-10.35,-73],[-12.55,-74.6]],1.4,.045,C.cream);

  function bridge({ name,ax,az,bx,bz }: typeof FRONT_BRIDGES[number]) {
    const length=Math.hypot(bx-ax,bz-az);
    const group=new THREE.Group(); group.name=name; group.position.set((ax+bx)/2,0,(az+bz)/2); group.rotation.y=Math.atan2(-(bz-az),bx-ax); world.add(group);
    const b=new Bricks(group),segments=36;
    const height=(t:number)=>t<.22?THREE.MathUtils.lerp(1.42,4.4,t/.22):t>.78?THREE.MathUtils.lerp(4.4,.48,(t-.78)/.22):4.4;
    for(let i=0;i<segments;i++) {
      const t=i/segments,n=(i+1)/segments,x=(t-.5)*length,nx=(n-.5)*length;
      b.beam(V(x,height(t)-.16,0),V(nx,height(n)-.16,0),.32,4.9,C.white);
      b.beam(V(x,height(t)+.015,0),V(nx,height(n)+.015,0),.05,4.45,C.cream);
      for(const z of [-2.32,2.32]) {
        b.beam(V(x,height(t)+1.28,z),V(nx,height(n)+1.28,z),.13,.17,'#bdd8d8');
        b.beam(V(x,height(t)+.41,z),V(nx,height(n)+.41,z),.1,.12,C.white);
        b.box(x,height(t),z,.14,1.32,.14,C.white);
      }
    }
    for(const z of [-2.32,2.32]) b.box(length/2,height(1),z,.14,1.32,.14,C.white);
    // Shallow arch spandrels sit above the navigation clearance, with no piers in the channel.
    const span=length*.56/5;
    for(let i=0;i<5;i++) for(const z of [-2.36,2.1]) {
      const shape=new THREE.Shape(); shape.moveTo(-span/2,0); shape.lineTo(span/2,0); shape.lineTo(span/2,-.85);
      shape.quadraticCurveTo(0,.48,-span/2,-.85); shape.closePath();
      mesh('White bridge arch',new THREE.ExtrudeGeometry(shape,{depth:.26,bevelEnabled:false}),C.white,(i-2)*span,4.06,z,group);
    }
    b.finish();
  }
  FRONT_BRIDGES.forEach(bridge);

  // Garden beds and the crescent walk follow the lake edge behind the red roundel.
  arcBand('Lakefront garden crescent',9.8,18.3,Math.PI*.09,Math.PI*.91,.22,C.grass);
  arcBand('Curved garden promenade',12.1,14.1,Math.PI*.09,Math.PI*.91,.3,C.cream);
  for(const [start,end] of [[.14,.32],[.37,.62],[.67,.86]]) arcBand('Inset crescent planting bed',10.2,11.8,Math.PI*start,Math.PI*end,.31,'#5f994a');
  slab('Left lakefront planting strip',[[-42,-53],[-36,-57],[-28,-52],[-24,-47],[-20,-46],[-20,-39],[-27,-36],[-31,-44]],.2,.12,C.grass);
  slab('Right lakefront planting strip',[[23,-53],[33,-54],[40,-49],[40,-37],[31,-35],[25,-39],[21,-44]],.2,.12,C.grass);
  for(const [x,z,s,c] of [
    [-19,-33,1.05,1],[-20,-39,.95,0],[-15,-40,1.1,1],[-9,-43,1,0],[-3,-43,1.05,1],[3,-40,.95,0],[9,-38,1.1,1],[12,-33,1.05,0],
    [-34,-53,.9,0],[-28,-50,1.05,1],[-26,-45,.88,0],[-24,-39,.96,0],
    [24,-50,.9,1],[32,-52,.85,0],[38,-49,.92,0],[39,-38,1,1],
  ]) tree(x,z,s,Boolean(c));
  bricks.cylinder(-5,.23,-27,10.2,.08,C.cream);
  bricks.cylinder(-5,.31,-27,8.6,.045,'#ee5058');
  bricks.cylinder(-5,.355,-27,6.4,.022,'#f3a09b');
  const canvas=document.createElement('canvas'); canvas.width=768; canvas.height=384;
  const ctx=canvas.getContext('2d')!; ctx.font='italic 700 225px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle';ctx.fillStyle='#d85b60';ctx.fillText('LEGO',384,210,700);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  const roundel=new THREE.Mesh(new THREE.PlaneGeometry(11,5.5),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));
  roundel.name='LEGO plaza roundel';roundel.position.set(-5,.389,-27);roundel.rotation.x=-Math.PI/2;world.add(roundel);
  canopy('West lakeside pastel canopy',-34,-50,.53);
  canopy('Southwest lakeside pastel canopy',-22,-39,.58);

  // The slim colorful activity strip sits between two long shelters on the east shore.
  const play=new THREE.Group();play.name='Lakeside colorful activity court';play.position.set(30,.33,-43);play.rotation.y=-.18;world.add(play);
  const p=new Bricks(play);
  p.box(0,0,0,7,.16,13.4,'#9bcfd6');p.box(0,.16,0,5.2,.04,11.8,C.cream);
  for(const side of [-1,1]) {
    for(let i=0;i<8;i++) p.box(side*3.1,.16,-5.6+i*1.6,.16,1.15,.16,i%2?C.white:C.yellow);
    p.box(side*3.1,1.31,0,.14,.1,12.2,C.white);
    for(let i=0;i<5;i++) {p.box(side*1.9,.23,-5+i*2.4,.7,.56,.7,[C.red,C.blue,C.yellow,C.purple,C.green][i]);p.cylinder(side*1.9,.79,-5+i*2.4,.2,.15,C.yellow);}
  }
  p.box(0,.22,0,1.2,.22,11.2,C.aqua);p.cylinder(0,.44,-3.6,.62,3.3,C.purple);
  for(let i=0;i<8;i++) {const a=i*Math.PI/4;p.beam(V(0,3.1,-3.6),V(Math.sin(a)*1.55,2.55,-3.6+Math.cos(a)*1.55),.17,.17,i%2?C.blue:C.pink);}
  p.cylinder(0,.44,1.5,.7,1.6,C.yellow);p.box(0,2.04,1.5,1.8,.23,1.8,C.blue);p.finish();
  canopy('Activity court west shelter',24.4,-43.4,Math.PI/2-.18,9.4);
  canopy('Activity court east shelter',35.6,-42.6,Math.PI/2-.18,9.4);

  const sprayMaterial=new THREE.MeshBasicMaterial({color:'#e4fbff',transparent:true,opacity:.7,depthWrite:false});
  const sprayBlue=new THREE.MeshBasicMaterial({color:'#a5e5f2',transparent:true,opacity:.65,depthWrite:false});
  const droplets: { object: THREE.Mesh; curve: THREE.Curve<THREE.Vector3>; phase: number }[]=[];
  const dropGeometry=new THREE.SphereGeometry(.075,5,4);
  function jet(name:string,curve:THREE.Curve<THREE.Vector3>,radius:number,phase:number,parent=world) {
    const object=new THREE.Mesh(new THREE.TubeGeometry(curve,28,radius,5,false),phase%2?sprayMaterial:sprayBlue);object.name=name;parent.add(object);
    for(let j=0;j<2;j++) {const drop=new THREE.Mesh(dropGeometry,sprayMaterial);drop.name='Animated fountain droplet';parent.add(drop);droplets.push({object:drop,curve,phase:phase*.071+j*.5});}
  }
  for(const [fx,fz] of [[-10,-52],[7,-52]]) {
    const fountain=new THREE.Group();fountain.name='Lake fan fountain';fountain.position.set(fx,.2,fz);world.add(fountain);
    for(let i=0;i<32;i++) {
      const a=i/32*Math.PI*2,r=4.1+(i%3)*.25;
      const points=Array.from({length:17},(_,j)=>{const t=j/16;return V(Math.cos(a)*r*t,.05+Math.sin(Math.PI*t)*(2.25+(i%4)*.15),Math.sin(a)*r*t);});
      jet('Fan fountain water arc',new THREE.CatmullRomCurve3(points),i%3?.025:.04,i,fountain);
    }
    for(const radius of [3.9,4.6]) {
      const ripple=mesh('Lake fan fountain ripple',new THREE.TorusGeometry(radius,.025,4,80),'#a1e0ec',0,.025,0,fountain);ripple.rotation.x=-Math.PI/2;ripple.castShadow=false;
    }
  }
  for(const x of [-8,0,8]) for(let i=0;i<5;i++) {
    const a=i*Math.PI*2/5;
    jet('Entrance fountain curtain',new THREE.CatmullRomCurve3([V(x,.22,-69.15),V(x+Math.sin(a)*.14,4.8+(i%2)*.4,-69.15),V(x+Math.sin(a)*.35,.25,-69.15+Math.cos(a)*.35)]),.045,i);
  }
  for(let i=0;i<42;i++) {
    const x=-21+(i*13%43),z=-63+(i*7%13),length=.8+i%3;
    const curve=new THREE.CatmullRomCurve3([V(x,.213,z),V(x+length*.5,.213,z+.22),V(x+length,.213,z-.03)]);
    const line=mesh('Lake surface glint',new THREE.TubeGeometry(curve,8,.021,4,false),'#87d5e9');line.castShadow=false;
  }

  const boats:THREE.Group[]=[];
  for(let i=0;i<2;i++) {
    const boat=new THREE.Group();boat.name='Lake excursion boat';world.add(boat);boats.push(boat);const b=new Bricks(boat),color=i?C.green:C.red;
    const hull=[[-1.65,-3.7],[-1.2,-4.4],[0,-4.9],[1.2,-4.4],[1.65,-3.7],[1.65,3.7],[1.2,4.4],[0,4.9],[-1.2,4.4],[-1.65,3.7]];
    slab('Lake boat yellow hull',hull,-.06,.7,C.yellow,boat);
    slab('Lake boat gunwale',hull.map(([x,z])=>[x*.98,z*.97]),.64,.15,color,boat);
    for(const side of [-1,1]) for(let j=0;j<7;j++) b.box(side*1.66,.1,-3+j, .035,.4,.7,j%2?color:C.yellow);
    b.box(0,.57,0,2.9,.2,7.6,color);
    for(const x of [-1.35,1.35]) {b.box(x,.75,0,.18,.58,7.2,color);for(const z of [-2.8,0,2.8]) b.box(x,.9,z,.14,1.84,.14,C.yellow);}
    for(const z of [-2.4,-.8,.8,2.4]) {b.box(0,.76,z,2.5,.56,.4,C.yellow);for(const x of [-.64,.64]) person(b,x,.89,z,[C.white,C.blue,C.pink][Math.abs(Math.round(z))%3]);}
    const roof=new THREE.Shape();roof.moveTo(-1.9,2.95);roof.quadraticCurveTo(0,3.75,1.9,2.95);roof.lineTo(1.9,2.73);roof.quadraticCurveTo(0,3.53,-1.9,2.73);roof.closePath();
    mesh('Lake boat canopy',new THREE.ExtrudeGeometry(roof,{depth:8.7,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),color,0,0,-4.35,boat);
    for(const z of [-3.8,3.8])b.box(0,2.8,z,3.7,.13,.18,C.yellow);
    b.finish();
  }
  for(const [x,z,yaw] of [[-39,-51,0],[-29,-37,.2],[-18,-26,.5],[-15,-21,0],[6,-25,1],[9,-30,0],[19,-39,1],[28,-35,2],[32,-36,0],[38,-44,1],[-17,-77,0],[17,-77,2]]) {
    person(bricks,x,.36,z,[C.red,C.blue,C.white][Math.abs(Math.round(x))%3],yaw);
    person(bricks,x+1.2,.36,z+.8,C.yellow,yaw+.3);
  }
  for(const [x,z] of [[-5,-77],[5,-76],[-3,-75]]) person(bricks,x,1.46,z,C.red);
  bricks.finish();
  markAnimated(...boats, ...droplets.map(drop => drop.object));
  return { world, update: (time:number) => {
    droplets.forEach(({object,curve,phase})=>object.position.copy(curve.getPoint((time*.00042+phase)%1)));
    boats.forEach((boat,i)=>{const t=time*.00012+i*2.3;boat.position.set((i?11:-11)+Math.sin(t)*2,.22+Math.sin(t*2)*.035,-59.6+Math.cos(t)*.65);boat.rotation.set(0,(i?-.5:.5)*Math.PI+Math.sin(t)*.06,Math.sin(t*1.7)*.012);});
  }};
}
