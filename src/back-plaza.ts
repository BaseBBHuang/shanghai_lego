import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import letteringFont from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { Bricks } from './bricks';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = {
  cream: '#fff0ce', white: '#f4f3de', teal: '#299e91', green: '#52b85a',
  grass: '#93ce4b', lime: '#bbdb46', yellow: '#fbd851', blue: '#208ec5',
  navy: '#246aa3', purple: '#8053af', violet: '#65418a', lilac: '#b9a0d8',
  pink: '#dc7cbe', blush: '#efbeda', red: '#ed514d', aqua: '#91dcd5',
};

export const BACK_PLAZA = {
  center: [-7, 4, -19], theater: [-45, 5, -25], carousel: [22, 7, -20], lake: [10, 2, -53],
} as const;

/** The open theatre, circular plaza and carousel behind the first street frontage. */
export function createBackPlaza() {
  const world = new THREE.Group(); world.name = 'Bricktopia rear plaza'; world.position.y = .55;
  const bricks = new Bricks(world);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  const font = new FontLoader().parse(letteringFont);
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = world) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .43 }));
    const object = new THREE.Mesh(geometry, materials.get(color)!);
    object.name = name; object.position.set(x, y, z); object.castShadow = true; object.receiveShadow = true; parent.add(object);
    return object;
  }
  function shape(points: number[][]) {
    const outline = new THREE.Shape();
    points.forEach(([x, z], i) => i ? outline.lineTo(x, -z) : outline.moveTo(x, -z));
    outline.closePath(); return outline;
  }
  function slab(name: string, points: number[][], y: number, h: number, color: string, parent = world) {
    const geometry = new THREE.ExtrudeGeometry(shape(points), { depth: h, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    return mesh(name, geometry, color, 0, y, 0, parent);
  }
  function flatShape(name: string, outline: THREE.Shape, color: string, x: number, y: number, z: number, parent = world) {
    const object = mesh(name, new THREE.ShapeGeometry(outline, 48), color, x, y, z, parent);
    object.rotation.x = -Math.PI / 2; return object;
  }
  function textPanel(name: string, text: string, width: number, height: number, color: string, ink: string, x: number, y: number, z: number, parent = world) {
    const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 256;
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    function draw() {
      const ctx = canvas.getContext('2d')!; ctx.clearRect(0, 0, 1024, 256);
      if (color !== 'transparent') { ctx.fillStyle = color; ctx.fillRect(0, 0, 1024, 256); }
      ctx.fillStyle = ink; ctx.font = '800 140px "Noto Sans SC", "PingFang SC", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 512, 137, 960); texture.needsUpdate = true;
    }
    draw(); void document.fonts.load('800 140px "Noto Sans SC"').then(draw, () => {});
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
    panel.name = name; panel.position.set(x, y, z); parent.add(panel); return panel;
  }
  function raisedText(text: string, width: number, color: string, x: number, y: number, z: number, parent: THREE.Group) {
    const geometry = new TextGeometry(text, { font, size: 2, depth: .22, curveSegments: 3, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 1 });
    geometry.computeBoundingBox();
    const span = geometry.boundingBox!.max.x - geometry.boundingBox!.min.x;
    geometry.translate(-span / 2, 0, 0);
    const letters = mesh(`${text} raised lettering`, geometry, color, x, y, z, parent); letters.scale.x = width / span;
  }
  function person(b: Bricks, x: number, y: number, z: number, color: string, yaw = 0, seated = false) {
    const p = b.at(x, y, z, yaw, .38);
    for (const dx of [-.35, .35]) {
      p.box(dx, 0, seated ? .5 : 0, .58, seated ? .65 : 1.2, seated ? 1.4 : .7, C.navy);
      p.box(dx, 0, .4, .58, .25, .8, C.navy);
    }
    p.box(0, seated ? .65 : 1.2, 0, 1.4, 1.25, .85, color);
    p.cylinder(0, seated ? 1.9 : 2.45, 0, .51, .83, C.yellow);
    p.cylinder(0, seated ? 2.73 : 3.28, 0, .28, .17, C.yellow);
    for (const dx of [-.9, .9]) p.box(dx, seated ? .75 : 1.3, .12, .38, 1.05, .48, color);
  }
  function tree(x: number, z: number, scale = 1, evergreen = false) {
    const b = bricks.at(x, .2, z, 0, scale);
    b.cylinder(0, 0, 0, .25, 2.6, '#a49652');
    if (evergreen) {
      for (let i = 0; i < 3; i++) mesh('Tapered garden tree', new THREE.ConeGeometry((1.7 - i * .35) * scale, 3.3 * scale, 7), i % 2 ? C.green : '#61b350', x, (3.2 + i * 1.05) * scale, z);
    } else {
      const crown = mesh('Rounded garden tree', new THREE.IcosahedronGeometry(1.95 * scale, 1), '#75bb46', x, 3.8 * scale, z);
      crown.scale.set(.95, 1.3, .9);
      mesh('Upper foliage', new THREE.IcosahedronGeometry(1.25 * scale, 1), '#83c747', x + .4 * scale, 5.1 * scale, z - .25);
    }
  }
  function palm(x: number, z: number, scale = 1) {
    bricks.cylinder(x, .2, z, .2 * scale, 4.4 * scale, '#a5a267');
    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7;
      const points = [V(x, 4.6 * scale, z), V(x + Math.sin(a) * 1.4 * scale, 5.4 * scale, z + Math.cos(a) * 1.4 * scale), V(x + Math.sin(a) * 2.6 * scale, 4.2 * scale, z + Math.cos(a) * 2.6 * scale)];
      const leaf = mesh('Palm frond', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 8, .22 * scale, 4, false), '#63b675');
      leaf.castShadow = false;
    }
  }
  function canopy(x: number, z: number, yaw: number, blue = false) {
    const b = bricks.at(x, .16, z, yaw);
    for (const dx of [-3.6, 3.6]) for (const dz of [-1.1, 1.1]) b.box(dx, 0, dz, .16, 2.85, .16, C.white);
    b.box(0, 2.85, 0, 8, .17, 3, C.white);
    for (let i = 0; i < 4; i++) b.box(-2.94 + i * 1.96, 3.02, 0, 1.85, .11, 2.7, blue ? (i % 2 ? C.navy : '#7faecf') : [C.aqua, C.blush, C.lilac, C.white][i]);
    b.box(0, .25, -.6, 6.8, .55, .7, blue ? C.navy : C.lilac);
  }

  // Cream pedestrian space extends from the street passage around the new attractions.
  slab('Rear pedestrian plaza', [[-68, -49], [-36, -68], [30, -72], [62, -59], [67, -17], [58, 5], [34, 10], [16, 8], [-20, 18], [-28, 5], [-59, 6]], -.02, .14, C.cream);
  const tileColors = [C.aqua, '#d9eb9b', C.blush, '#c8dfdd', '#eae6af'];
  for (let ix = 0; ix < 34; ix++) for (let iz = 0; iz < 24; iz++) {
    const x = -64 + ix * 3.7, z = -66 + iz * 3.4;
    if ((ix * 13 + iz * 7) % 11 > 2 || x > 60 || (z > -5 && x < -27)) continue;
    bricks.box(x, .125, z, 1.15, .035, 1.1, tileColors[(ix + iz) % tileColors.length]);
  }

  // Open theatre: chamfered green shell, purple stage and three banks of yellow seating.
  const theater = new THREE.Group(); theater.name = 'Open theatre'; theater.position.set(-45, 0, -25); theater.rotation.y = Math.PI / 2 - .12; world.add(theater);
  const t = new Bricks(theater);
  const footprint = [[-17, -13], [17, -13], [17, 7], [11, 14], [-11, 14], [-17, 7]];
  slab('Theatre foundation', footprint, .13, .55, C.lilac, theater);
  slab('Purple auditorium floor', footprint.map(([x, z]) => [x * .95, z * .95]), .68, .18, '#b9a2d0', theater);
  t.box(0, .68, -12.65, 34, 10.8, .8, C.teal);
  t.box(0, 1.3, -12.16, 31.5, 9.7, .15, '#e3ded0');
  for (const x of [-16.65, 16.65]) {
    t.box(x, .68, -3, .8, 9.4, 19.5, C.teal);
    t.box(x - Math.sign(x) * .46, 1.3, -3, .16, 8.5, 18.8, '#e5decf');
    t.box(x, 10.08, -3, 1, .25, 20, C.aqua);
  }
  t.box(0, 11.48, -12.65, 34.4, .3, 1.1, C.aqua);
  for (const side of [-1, 1]) {
    const wall = t.at(side * 13.85, .68, 10.2, Math.atan2(-7, -side * 5.7));
    wall.box(0, 0, 0, 9.05, 7.8, .8, C.teal);
    wall.box(0, 7.8, 0, 9.15, .3, 1, C.aqua);
  }
  // A central entrance remains open below the lower front wall.
  // Purple pixel fields wrap the theatre walls below the green rim.
  for (const side of [-1, 1]) {
    const wall = t.at(side * 17.09, 0, -3, side * Math.PI / 2);
    wall.box(0, .72, 0, 19.3, 5.8, .12, side < 0 ? C.violet : C.teal);
    for (let row = 0; row < 4; row++) for (let col = 0; col < 12; col++) {
      const color = (col + row * 2) % 8 < 4 ? C.purple : C.teal;
      wall.box(-8.8 + col * 1.58, .8 + row * 1.36, .09, 1.56, 1.34, .08, color);
      if ((col * 7 + row * 3) % 5 < 2) wall.box(-8.8 + col * 1.58, 1.12 + row * 1.36, .15, .95, .38, .06, col % 3 ? C.lilac : C.yellow);
    }
  }
  for (const x of [-7.7, 7.7]) t.box(x, .68, 13.65, 6.6, 6.5, .8, C.teal);
  t.box(0, 5, 13.65, 22, 2.2, .8, C.teal);
  const stage = new THREE.Shape(); stage.moveTo(-8, 5); stage.lineTo(8, 5); stage.lineTo(8, 0); stage.absarc(0, 0, 8, 0, Math.PI, true); stage.closePath();
  const stageMesh = mesh('Semicircular purple stage', new THREE.ExtrudeGeometry(stage, { depth: .6, bevelEnabled: false }), C.purple, 0, 1.2, -6, theater); stageMesh.rotation.x = -Math.PI / 2;
  t.box(0, 1.8, -10.8, 17.2, 8.6, .3, C.lilac);
  for (const x of [-8.1, 8.1]) t.box(x, 1.8, -10.55, 2.1, 8.6, .3, C.purple);
  for (const x of [-5.5, 0, 5.5]) {
    t.box(x, 9.9, -9.9, .7, .38, .9, C.violet);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.1, 7.6, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff4c3', transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide }));
    beam.name = 'Theatre spotlight'; beam.position.set(x, 5.85, -6.8); beam.rotation.x = -.29; theater.add(beam);
    const spot = mesh('Stage light pool', new THREE.CircleGeometry(2.05, 32), '#dcd0b9', x, 1.815, -5.8, theater); spot.rotation.x = -Math.PI / 2;
  }
  for (let row = 0; row < 5; row++) {
    const y = .86 + row * 1.03, z = 4 + row * 1.65;
    t.box(0, .86, z, 19.5, row * 1.03 + .75, 1.65, '#ddd9cc');
    for (const x of [-5.5, 5.5]) {
      t.box(x, y + .75, z, 8.3, .24, 1, C.yellow);
      t.box(x, y + .99, z + .4, 8.3, .55, .14, '#f2cb51');
    }
    for (const side of [-1, 1]) {
      const x = side * (9.7 + row * 1.35);
      t.box(x, .86, -3.3, 1.35, row * 1.1 + .75, 13, '#ddd9cc');
    }
  }
  // Seats along the side aisles face the centre stage.
  for (const side of [-1, 1]) for (let row = 0; row < 5; row++) {
    const x = side * (9.7 + row * 1.35), y = 1.61 + row * 1.1;
    t.box(x, y, -3.3, .95, .24, 12.8, C.yellow);
    t.box(x + side * .44, y + .24, -3.3, .14, .55, 12.8, '#f2cb51');
  }
  for (let i = 0; i < 17; i++) {
    const row = i % 5, side = i % 2 ? -1 : 1;
    if (i < 9) person(t, side * (3.3 + (i % 3) * 2.1), 1.85 + row * 1.03, 4 + row * 1.65, [C.red, C.blue, C.white][i % 3], Math.PI, true);
    else person(t, side * (9.7 + row * 1.35), 1.85 + row * 1.1, -7 + (i % 4) * 3, [C.pink, C.white, C.blue][i % 3], -side * Math.PI / 2, true);
  }
  for (let i = 0; i < 25; i++) {
    const x = -10 + (i % 11) * 1.9, y = 1.2 + Math.floor(i / 11) * 1.4;
    if (Math.abs(x) < 3.6) continue;
    t.box(x, y, 14.1, 1.6, .65, .1, [C.purple, C.lilac, C.yellow][i % 3]);
  }
  t.box(0, 6.45, 14.7, 20.5, .28, 3.2, C.white);
  t.box(0, 6.73, 14.7, 19.8, .22, 2.65, C.aqua);
  t.box(0, 7.1, 13.8, 21.7, 3.15, .45, C.purple);
  t.box(0, 10.25, 13.8, 22, .3, .75, C.aqua);
  raisedText('THEATER', 18, C.white, 0, 7.65, 14.1, theater);
  for (const x of [-9.8, 9.8]) t.box(x, .68, 15.1, .22, 5.8, .22, C.purple);
  t.finish();

  // The red LEGO roundel is painted flat into the plaza, with a broad lighter centre.
  bricks.cylinder(-5, .14, -27, 8.4, .06, '#f05b60');
  bricks.cylinder(-5, .201, -27, 6.3, .018, '#f59a96');
  const roundel = textPanel('LEGO plaza roundel', 'LEGO', 13, 6.5, 'transparent', '#dc575d', -5, .224, -27);
  roundel.rotation.x = -Math.PI / 2;
  // The carousel sits on an octagonal lime pavilion with a real open colonnade.
  const carousel = new THREE.Group(); carousel.name = 'Rotating Brick Party'; carousel.position.set(22, 0, -20); world.add(carousel);
  const c = new Bricks(carousel);
  mesh('Carousel lawn island', new THREE.CylinderGeometry(16.3, 16.8, .25, 64), C.grass, 0, .2, 0, carousel);
  mesh('Carousel cream perimeter walk', new THREE.RingGeometry(14.4, 15.35, 64), C.cream, 0, .34, 0, carousel).rotation.x = -Math.PI / 2;
  const octagon = Array.from({ length: 8 }, (_, i) => [Math.sin(i * Math.PI / 4 + Math.PI / 8) * 13.6, Math.cos(i * Math.PI / 4 + Math.PI / 8) * 13.6]);
  slab('Lime carousel podium', octagon, .35, 3.2, '#c0d66d', carousel);
  slab('Carousel podium cornice', octagon.map(([x, z]) => [x * 1.05, z * 1.05]), 3.55, .7, C.lime, carousel);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const post = c.at(Math.sin(a) * 12.5, .4, Math.cos(a) * 12.5, a);
    for (let row = 0; row < 5; row++) post.box(0, row * .57, 0, .8, .55, .45, [C.blue, C.aqua, C.pink, C.yellow, C.white][row]);
    for (const dx of [-2.6, 2.6]) post.box(dx, .5, .04, 1.55, 1.75, .16, '#d7e4ba');
  }
  for (let i = 0; i < 7; i++) c.box(0, .17 + i * .59, 15 - i * .54, 5.4, .59, 1.1, i % 2 ? C.lime : '#d3e780');
  mesh('Raised carousel deck', new THREE.CylinderGeometry(9.8, 10, .3, 64), C.yellow, 0, 4.43, 0, carousel);
  mesh('Carousel blue rim', new THREE.TorusGeometry(9.6, .17, 8, 80), C.blue, 0, 4.65, 0, carousel).rotation.x = Math.PI / 2;
  c.cylinder(0, 4.58, 0, 1.15, 8.1, C.white);
  for (let row = 0; row < 9; row++) c.cylinder(0, 4.65 + row * .83, 0, 1.19, .38, row % 2 ? C.yellow : C.blue);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, x = Math.sin(a) * 9.2, z = Math.cos(a) * 9.2;
    c.cylinder(x, 4.58, z, .16, 7.25, C.navy);
    c.cylinder(x, 4.58, z, .26, .45, C.yellow);
    c.cylinder(x, 11.35, z, .26, .45, C.yellow);
    if (i === 0 || i === 11) continue;
    for (let j = 0; j < 5; j++) {
      const r = a + j / 5 * Math.PI / 6;
      c.cylinder(Math.sin(r) * 9.55, 4.6, Math.cos(r) * 9.55, .055, 1.5, C.blue);
    }
    const a2 = a + Math.PI / 6;
    c.beam(V(Math.sin(a) * 9.55, 6.1, Math.cos(a) * 9.55), V(Math.sin(a2) * 9.55, 6.1, Math.cos(a2) * 9.55), .12, .12, C.yellow);
  }
  for (let i = 0; i < 16; i++) {
    const start = i * Math.PI / 8, end = (i + 1) * Math.PI / 8;
    const points = [0, 17.05, 0, Math.sin(start) * 10.45, 12.15, Math.cos(start) * 10.45, Math.sin(end) * 10.45, 12.15, Math.cos(end) * 10.45];
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3)); geometry.computeVertexNormals();
    const roof = mesh('Blue and yellow carousel canopy', geometry, i % 2 ? C.yellow : C.blue, 0, 0, 0, carousel); roof.material.side = THREE.DoubleSide;
  }
  for (const [y, radius, color] of [[12.1, 10.4, C.navy], [11.85, 10.3, C.aqua], [11.62, 10.1, C.yellow]] as const) {
    mesh('Carousel canopy rim', new THREE.TorusGeometry(radius, .14, 8, 80), color, 0, y, 0, carousel).rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16;
    mesh('Canopy scalloped valance', new THREE.SphereGeometry(.36, 10, 6), i % 2 ? C.yellow : C.blue, Math.sin(a) * 10.25, 11.62, Math.cos(a) * 10.25, carousel).scale.set(1, .75, .5);
  }
  c.cylinder(0, 17.05, 0, .4, .45, C.yellow); c.cylinder(0, 17.5, 0, .1, 2, C.white);
  const pennant = new THREE.Shape(); pennant.moveTo(0, 0); pennant.lineTo(1.8, -.2); pennant.lineTo(1.35, -.6); pennant.lineTo(0, -.55); pennant.closePath();
  mesh('Carousel red pennant', new THREE.ShapeGeometry(pennant), C.red, .1, 19.25, 0, carousel).material.side = THREE.DoubleSide;
  c.finish();
  const turntable = new THREE.Group(); turntable.name = 'Carousel moving platform'; turntable.position.y = 4.59; carousel.add(turntable);
  mesh('Carousel rotating floor', new THREE.CylinderGeometry(8.9, 8.9, .14, 64), '#f4eabf', 0, 0, 0, turntable);
  const horses: THREE.Group[] = [];
  const moving = new Bricks(turntable);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, x = Math.sin(a) * 6.6, z = Math.cos(a) * 6.6;
    moving.cylinder(x, .1, z, .09, 7.3, C.yellow);
    const mount = new THREE.Group(); mount.name = 'Carousel horse'; mount.position.set(x, 1.1, z); mount.rotation.y = a + Math.PI / 2; turntable.add(mount); horses.push(mount);
    const h = new Bricks(mount), color = [C.pink, C.blue, C.red, C.purple][i % 4];
    h.box(0, .85, 0, 1, .9, 2.5, C.white);
    h.box(0, 1.4, .85, .82, 1.5, .74, C.white);
    h.box(0, 2.25, 1.25, .78, .55, 1.1, C.white);
    h.box(0, 1.74, .44, .8, 1.1, .24, C.yellow);
    for (const x of [-.24, .24]) h.box(x, 2.8, .9, .2, .42, .24, C.white);
    for (const x of [-.58, .58]) for (const z of [-.7, .8]) h.box(x, .1, z, .24, 1.15, .3, C.white);
    h.box(0, 1.72, -.18, 1.14, .22, 1, color);
    h.box(0, .8, -1.3, .38, 1.1, .35, C.yellow);
    h.box(.41, 2.54, 1.3, .05, .12, .12, '#2d3742');
    if (i % 2 === 0) person(h, 0, 1.95, -.2, color, 0, true);
    h.finish();
  }
  moving.finish();

  // The small pink pavilion has candy-striped corner towers and a pitched magenta roof.
  const pinkHouse = new THREE.Group(); pinkHouse.name = 'Pink pavilion'; pinkHouse.position.set(51, 0, -38); pinkHouse.rotation.y = -.16; world.add(pinkHouse);
  const p = new Bricks(pinkHouse);
  p.box(0, .15, 0, 12, .45, 15, C.blush);
  p.box(0, .6, 0, 10.8, 6.5, 13.5, C.white);
  p.box(0, 1.3, 6.82, 4.3, 4.6, .18, C.pink);
  p.box(0, 1.55, 6.95, 3.6, 4.1, .1, '#ac70af');
  p.box(0, 1.55, 7.02, .13, 4.1, .07, C.white);
  for (const x of [-3.8, 3.8]) p.box(x, 2.3, 6.83, 1.6, 2.4, .15, C.blush);
  for (const x of [-5.35, 5.35]) for (const z of [-6.65, 6.65]) {
    for (let i = 0; i < 12; i++) p.cylinder(x, .6 + i * .62, z, .35, .61, i % 2 ? C.white : C.pink);
    mesh('Pink tower pearl', new THREE.SphereGeometry(.56, 16, 10), C.blush, x, 8.7, z, pinkHouse);
    p.cylinder(x, 9.2, z, .11, .65, C.white);
  }
  const roofShape = new THREE.Shape(); roofShape.moveTo(-5.85, 0); roofShape.lineTo(0, 3.3); roofShape.lineTo(5.85, 0); roofShape.closePath();
  mesh('Pink gabled roof', new THREE.ExtrudeGeometry(roofShape, { depth: 14.2, bevelEnabled: false }), C.pink, 0, 7.13, -7.1, pinkHouse);
  p.box(0, 10.42, 0, .24, .24, 14.4, C.white);
  for (const x of [-5.82, 5.82]) p.box(x, 7.08, 0, .25, .2, 14.5, C.blush);
  for (const z of [-7.13, 7.13]) for (const x of [-5.8, 5.8]) p.beam(V(0, 10.5, z), V(x, 7.2, z), .2, .2, C.white);
  p.box(0, 6.1, 6.97, 6.5, .28, .32, C.blush);
  p.finish();

  // Lake and fan-shaped fountains form the garden edge behind the circular plaza.
  const lake = new THREE.Shape();
  lake.moveTo(-19, -7); lake.bezierCurveTo(-25, -3, -21, 8, -12, 10);
  lake.bezierCurveTo(-3, 16, 5, 12, 11, 10); lake.bezierCurveTo(21, 8, 26, 0, 20, -6);
  lake.bezierCurveTo(16, -12, 8, -9, 0, -10); lake.bezierCurveTo(-8, -14, -15, -12, -19, -7); lake.closePath();
  flatShape('Lake stone margin', lake, '#a8be89', 10, .17, -54).scale.set(1.06, 1.08, 1);
  const water = flatShape('Blue garden lake', lake, '#4fc0db', 10, .19, -54);
  const waterMaterial = new THREE.MeshPhysicalMaterial({ color: '#55c4dc', roughness: .22, metalness: .1, clearcoat: .5 }); water.material = waterMaterial;
  for (let i = 0; i < 32; i++) {
    const x = -3 + (i * 7 % 28), z = -59 + (i * 3 % 10);
    bricks.box(x, .202, z, .9 + i % 3, .018, .1, i % 3 ? '#86d8e5' : '#b4e8e8');
  }
  for (const [x, z] of [[0, -51], [14, -58], [25, -51]]) {
    for (let i = 0; i < 9; i++) {
      const a = i / 8 * Math.PI * 1.6 - .8 * Math.PI;
      const points = [V(x, .25, z), V(x + Math.sin(a) * 1.3, 3.1 + i % 2 * .5, z + Math.cos(a) * 1.3), V(x + Math.sin(a) * 3.1, .25, z + Math.cos(a) * 3.1)];
      const jet = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 18, .048, 5, false), new THREE.MeshBasicMaterial({ color: '#e3fcfa', transparent: true, opacity: .75 }));
      jet.name = 'Fountain water jet'; world.add(jet);
    }
    mesh('Fountain ripple', new THREE.TorusGeometry(3.2, .045, 5, 48), '#b6edef', x, .235, z).rotation.x = Math.PI / 2;
  }
  // The Big Shop projects back from the blue-and-white street, with its graphic green roof.
  const shop = new THREE.Group(); shop.name = 'The Big Shop rear building'; shop.position.set(-38, 0, 7); world.add(shop);
  const s = new Bricks(shop);
  s.box(0, .14, 0, 23, 8.7, 21, C.white);
  for (const x of [-11.5, 11.5]) s.box(x, .14, 0, .35, 8.7, 21.2, C.yellow);
  s.box(0, 8.84, 0, 24, .5, 21.8, '#b9c2ae');
  s.box(0, 9.34, 0, 22.4, .12, 20.2, '#cedf88');
  slab('Shop green roof graphic', [[-9, -8], [-2, -8], [7, 8], [0, 8]], 9.48, .035, C.green, shop);
  slab('Shop light roof graphic', [[1, -8], [8, -8], [10, -3], [10, 7]], 9.48, .035, '#97c762', shop);
  s.box(-10.9, 9.49, 0, .35, .5, 20.2, C.lime);
  const rear = s.at(0, 0, -10.64, Math.PI);
  for (let col = 0; col < 11; col++) {
    rear.box(-10 + col * 2, .4, 0, 1.8, 3.6, .14, col % 3 ? '#67b4be' : C.blue);
    rear.box(-10 + col * 2, 4.2, 0, 1.8, 2.6, .14, col % 3 ? C.aqua : C.yellow);
    rear.box(-10.9 + col * 2, .4, .13, .15, 6.45, .15, C.white);
  }
  rear.box(0, .14, .28, 4.5, 3.6, .23, '#397c8a');
  rear.box(0, .14, .42, .13, 3.6, .1, C.white);
  rear.box(0, 3.8, 1.1, 23.4, .28, 2.4, C.yellow);
  rear.box(0, 4.08, 1.1, 23, .24, 2.1, C.blue);
  for (const side of [-1, 1]) {
    const facade = s.at(side * 11.7, 0, 0, side * Math.PI / 2);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 10; col++) {
      facade.box(-9 + col * 2, .8 + row * 2.2, 0, 1.8, 2, .13, col % 4 ? C.white : C.blue);
      facade.box(-9 + col * 2, 1.4 + row * 2.2, .1, .9, .85, .08, col % 4 ? C.aqua : C.yellow);
    }
  }
  const shopLogo = new THREE.Group(); shopLogo.position.set(0, 9.6, -2); shopLogo.rotation.y = Math.PI; shop.add(shopLogo);
  raisedText('THE', 3.2, C.blue, -3.7, 3.1, 0, shopLogo);
  raisedText('B', 2.8, '#e33b32', -3.7, .4, 0, shopLogo);
  raisedText('I', .85, C.blue, -.9, .4, 0, shopLogo);
  raisedText('G', 3.2, C.green, 1.9, .4, 0, shopLogo);
  raisedText('SHOP', 5.4, '#e33b32', 3.2, -.85, .15, shopLogo);
  s.finish();

  // Low walled garden behind the hotel, with palms, paths and lime toy-brick towers.
  const garden = bricks.at(10, .15, 2);
  garden.box(0, 0, 0, 16, .35, 10.5, '#afd283');
  garden.box(0, .35, 0, 13.8, .04, 8.3, C.cream);
  garden.box(0, .4, 0, 3.3, .025, 8.3, '#dddbb7');
  for (const x of [-7.8, 7.8]) garden.box(x, .35, 0, .45, .8, 10.5, C.green);
  for (const z of [-5, 5]) garden.box(0, .35, z, 16, .8, .45, C.pink);
  for (const x of [-5.3, 5.3]) for (const z of [-2.7, 2.7]) {
    garden.box(x, .4, z, 3.2, .3, 2.2, C.grass);
    garden.cylinder(x, .7, z, .22, 1.5, '#a4ae67');
    mesh('Hotel garden clipped tree', new THREE.SphereGeometry(1.15, 12, 8), C.green, x + 10, 2.8, z + 2);
  }
  for (const [x, z, h] of [[3, 8, 6.1], [18, 8, 4.4]] as const) {
    bricks.box(x, .15, z, 3.3, h, 3.5, '#8ecd45');
    for (const dx of [-.8, .8]) bricks.cylinder(x + dx, h + .15, z, .58, .4, C.lime);
  }
  canopy(10, 8.3, 0);
  for (const [x, z] of [[2,-1],[18,-2],[28,-8],[40,-6],[30,7],[20,5]]) palm(x, z, .8);

  // A small aqua swimming pool and blue shade cabanas occupy the hotel rear courtyard.
  const hotelPool = new THREE.Shape();
  hotelPool.moveTo(-3, -4); hotelPool.bezierCurveTo(-4.7, -7.7, 4.7, -7.7, 3, -4);
  hotelPool.bezierCurveTo(2.2, -1, 4.5, 1.8, 3.5, 4.4); hotelPool.bezierCurveTo(2, 7, -4.5, 6.7, -3.5, 2.9); hotelPool.bezierCurveTo(-2.5, 0, -2.1, -1.5, -3, -4); hotelPool.closePath();
  flatShape('Hotel courtyard pool coping', hotelPool, '#e2e7ba', 33, .21, .2).scale.set(1.18, 1.12, 1);
  flatShape('Hotel courtyard swimming pool', hotelPool, '#88ded7', 33, .24, .2);
  for (const [x, z] of [[32,-3],[34,1],[32.3,4]]) {
    const ripple = mesh('Hotel pool ripple', new THREE.TorusGeometry(1.2, .055, 5, 32, Math.PI * 1.5), '#c9f0df', x, .28, z); ripple.rotation.x = Math.PI / 2;
  }
  canopy(26.5, -.8, Math.PI / 2, true); canopy(39, -3.2, Math.PI / 2, true);
  for (const x of [28, 30]) {
    bricks.box(x, .18, -7.6, 1.1, .24, 2, C.white);
    bricks.box(x, .42, -8.3, 1.1, .7, .35, C.aqua);
  }

  // A toy animal sculpture on a blue disk marks the path just beyond the covered entrance.
  const animal = bricks.at(-10.5, .14, 7, -.1);
  animal.cylinder(0, 0, 0, 2.45, .22, C.blue);
  for (const x of [-1.2, 1.2]) for (const z of [-.6, .6]) animal.box(x, .22, z, .5, 1.55, .48, C.red);
  animal.box(0, 1.55, 0, 3.6, .95, 1.6, C.red);
  animal.box(-1.5, 2, 0, .9, 1.2, 1.35, C.red);
  animal.box(-2.35, 2.4, 0, 1.5, .7, 1.2, C.red);
  animal.box(0, 2.5, 0, 1.9, .3, 1.85, C.blue);
  animal.cylinder(.6, 2.8, 0, .45, .35, C.yellow);
  animal.box(-2.35, 2.9, .64, .18, .2, .1, '#303b38');
  animal.beam(V(1.7, 2.1, 0), V(2.6, 3.1, 0), .35, .35, C.green);
  animal.cylinder(2.6, 3, 0, .44, .3, C.yellow);

  // A narrow pastel play court beside the carousel has rails, seats and colored uprights.
  const play = bricks.at(42, .15, -23, -.12);
  play.box(0, 0, 0, 6.3, .15, 13.3, '#a1d7cf');
  for (const x of [-2.7, 2.7]) {
    play.box(x, .15, 0, .2, .12, 12.4, C.yellow);
    for (let i = 0; i < 7; i++) play.box(x, .27, -5.7 + i * 1.9, .15, 1.8, .15, i % 2 ? C.white : C.yellow);
    play.box(x, 2.07, 0, .17, .15, 12.4, C.white);
  }
  for (let i = 0; i < 4; i++) {
    const z = -4.4 + i * 2.8, color = [C.pink, C.yellow, C.blue, C.red][i];
    play.box(0, .18, z, 3.8, .2, 1.8, color);
    for (const x of [-1.4, 1.4]) play.box(x, .38, z, .5, 1.2, 1.7, color);
    play.box(0, .38, z - .65, 3.3, 1, .3, C.white);
    if (i % 2) person(play, -.5, .5, z, C.blue, 0, true);
  }

  // Trees enclose the attractions while leaving the central path and building entrances clear.
  slab('Lakefront green crescent', [[-20,-48],[-10,-44],[-8,-39],[-2,-38],[4,-38],[4,-35],[-8,-36],[-17,-39],[-23,-44]], .15, .14, C.grass);
  for (const [x,z,scale] of [[-64,-39,1.1],[-66,-26,1.25],[-66,-12,1],[-55,-47,1.15],[-43,-47,1.1],[-30,-45,.9],[-19,-43,.9],[-14,-40,.85],[-9,-38,.8],[1,-38,.9],[35,-42,.95],[40,-48,1.1],[57,-50,1.1],[61,-37,1.2],[60,-24,1.15],[52,-14,1],[49,-4,.9],[8,-11,.8],[22,-5,.8],[35,-11,.8],[-26,-5,.85],[-23,6,.75],[-3,6,.75],[-8,-15,.65],[-58,-5,.85],[-53,1,.75],[-61,-48,1],[-57,-52,1.15],[-51,-50,.9],[-13,-45,.8],[-8,-41,.9],[38,-44,.9],[60,-46,.8]]) tree(x,z,scale,Math.round(x+z)%3===0);
  for (const [x,z,yaw] of [[-23,-19,Math.PI/2],[-34,-46,0],[-10,-65,0],[33,-66,.35],[39,-40,.2],[-7,-9,0],[-49,-8,0]]) canopy(x,z,yaw);
  for (const [i, x, z] of [[0,-19,8],[1,-17,2],[2,-20,-6],[3,-12,-13],[4,-1,-15],[5,6,-25],[6,13,-7],[7,19,-3],[8,26,-3],[9,37,-35],[10,45,-11],[11,53,-29],[12,-27,-11],[13,-44,-8],[14,-31,-7],[15,-21,-33],[16,-17,-54],[17,35,-58],[18,-3,-42],[19,4,-68],[20,-58,-43],[21,59,-16],[22,23,7],[23,28,-7],[24,-16,14]]) {
    person(bricks,x,.17,z,[C.red,C.blue,C.white,C.pink,C.yellow][i%5],i*1.7);
  }
  bricks.finish();
  return { world, update: (time: number) => {
    turntable.rotation.y = time * .000075;
    horses.forEach((horse, i) => { horse.position.y = 1.1 + Math.sin(time * .0014 + i * Math.PI / 2) * .28; });
  } };
}
