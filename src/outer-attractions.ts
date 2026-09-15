import * as THREE from 'three';
import { Bricks, COURSE as H, palette as C } from './bricks';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const ATTRACTIONS_OFFSET_Z = -88;

/** Earlier park attractions are kept beyond the reconstructed entrance district. */
export function createOuterAttractions() {
  const world = new THREE.Group();
  world.name = 'Outer park attractions';
  world.position.z = ATTRACTIONS_OFFSET_Z;
  const bricks = new Bricks(world);
  const updates: ((time: number) => void)[] = [];

  function sign(text: string, x: number, y: number, z: number, color: string) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 100;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(2, 2, 508, 94, 18); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(8, 8, 496, 82, 12); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '700 38px "Noto Sans SC", Arial';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 256, 50);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }));
    sprite.position.set(x, y, z); sprite.scale.set(13, 2.54, 1); world.add(sprite);
  }

  function flag(b: Bricks, x: number, y: number, z: number, color: string) {
    b.cylinder(x, y, z, .16, 4.2, C.white);
    b.box(x + 1.3, y + 2.4, z, 2.7, 1.65, .16, color);
  }

  // An iconic yellow minifigure head on a tower of brightly interlocked bricks.
  const tower = bricks.at(0, .55, 6);
  tower.brick(0, 0, 0, 9, 9, C.blue, .8);
  tower.brick(0, .8, 0, 8, 8, C.yellow, .8);
  for (let row = 0; row < 6; row++) {
    const b = tower.at(0, 1.6 + row * H, 0);
    const colors = [C.red, C.yellow, C.blue, C.green];
    b.wall(0, 0, -5, 6, 1, [colors[row % 4]]);
    b.wall(0, 0, 5, 6, 1, [colors[(row + 1) % 4]]);
    b.wall(-5, 0, 0, 4, 1, [colors[(row + 2) % 4]], Math.PI / 2);
    b.wall(5, 0, 0, 4, 1, [colors[(row + 3) % 4]], Math.PI / 2);
  }
  tower.brick(0, 16, 0, 8, 8, C.red, .8);
  tower.cylinder(0, 16.8, 0, 5.7, 6.5, C.yellow);
  tower.cylinder(0, 23.3, 0, 2.8, 1.25, C.yellow);
  // Printed smile wraps around the cylindrical head, visible from the approach.
  const face = document.createElement('canvas'); face.width = 256; face.height = 128;
  const faceCtx = face.getContext('2d')!;
  faceCtx.fillStyle = '#171b1c';
  for (const x of [81, 175]) { faceCtx.beginPath(); faceCtx.ellipse(x, 46, 8, 12, 0, 0, Math.PI * 2); faceCtx.fill(); }
  faceCtx.lineWidth = 6; faceCtx.lineCap = 'round'; faceCtx.beginPath(); faceCtx.arc(128, 65, 35, .15, Math.PI - .15); faceCtx.stroke();
  const faceTexture = new THREE.CanvasTexture(face); faceTexture.colorSpace = THREE.SRGBColorSpace;
  const headPrint = new THREE.Mesh(new THREE.CylinderGeometry(5.72, 5.72, 5.6, 32, 1, true, -.85, 1.7), new THREE.MeshBasicMaterial({ map: faceTexture, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  headPrint.position.set(0, 20.4, 6); world.add(headPrint);
  sign('创想世界', 0, 28.5, 6, C.blue);

  // Castle walls have visible staggered joints, crenellations and tiered roofs.
  const castle = bricks.at(54, .55, -32);
  castle.brick(0, 0, 0, 13, 12, C.stone, .8);
  const keep = castle.at(0, .8, -2);
  keep.building(7, 6, 5, [C.stone, C.gray, C.stone, C.stone, C.gray]);
  keep.roof(8, 7, 12, C.purple);
  for (const x of [-9, 9]) for (const z of [-8, 8]) {
    const t = castle.at(x, .8, z);
    t.building(3, 3, 6, [C.stone, C.gray, C.stone]);
    t.brick(0, 14.4, 0, 4, 4, C.white, .8);
    t.roof(5, 5, 15.2, C.purple);
    flag(t, 0, 18, 0, C.yellow);
    t.box(0, 8, 3, 1.3, 3.1, .15, C.navy);
  }
  // Split front wall keeps the gate open for visitors.
  castle.wall(-5, .8, 9, 2, 3, [C.gray, C.stone]);
  castle.wall(5, .8, 9, 2, 3, [C.gray, C.stone]);
  castle.wall(0, 8, 9, 7, 1, [C.stone]);
  for (const x of [-6, -2, 2, 6]) castle.brick(x, 10.4, 9, 1, 1, C.stone, 1.6);
  castle.brick(0, .8, 12, 3, 3, C.brown, .4, false);
  sign('积木城堡', 54, 25, -32, C.purple);

  // Brick-built A-frame, segmented rim, and cabins that stay upright as they turn.
  const wheelX = -51, wheelZ = -30, radius = 13;
  const wheelBase = bricks.at(wheelX, .55, wheelZ);
  wheelBase.brick(0, 0, 0, 10, 6, C.yellow, .8);
  for (const z of [-2, 2]) {
    wheelBase.beam(V(-8, .8, z), V(0, 17, z), 1.5, 1.5, C.blue);
    wheelBase.beam(V(8, .8, z), V(0, 17, z), 1.5, 1.5, C.blue);
  }
  const rotation = new THREE.Group(); rotation.position.set(wheelX, 17.55, wheelZ + 2.6); world.add(rotation);
  const rotor = new Bricks(rotation);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, b = (i + 1) / 24 * Math.PI * 2;
    rotor.beam(V(Math.sin(a) * radius, Math.cos(a) * radius, 0), V(Math.sin(b) * radius, Math.cos(b) * radius, 0), .8, 1.15, C.red);
  }
  const cabins: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const p = V(Math.sin(a) * radius, Math.cos(a) * radius, 0);
    rotor.beam(V(0, 0, 0), p, .55, .65, C.white);
    const group = new THREE.Group(); group.position.copy(p); rotation.add(group); cabins.push(group);
    const cab = new Bricks(group), color = [C.yellow, C.azure, C.red, C.orange][i % 4];
    cab.brick(0, -2, 0, 2, 2, color, 1.1);
    cab.box(0, -1, -1.5, 3.8, 1.4, .6, color);
    for (const x of [-1.65, 1.65]) cab.box(x, -1, 0, .4, 2.6, .4, C.white);
    cab.brick(0, 1.5, 0, 2, 2, color, .65);
    cab.finish();
  }
  rotor.brick(0, -.8, .8, 2, 1, C.yellow, 1.6);
  rotor.finish();
  updates.push((t) => { rotation.rotation.z = t * .00009; cabins.forEach(cab => { cab.rotation.z = -rotation.rotation.z; }); });
  sign('欢乐摩天轮', wheelX, 34, wheelZ, C.red);

  // A pair of red rails, individual sleepers and modular studded support pylons.
  const track = new THREE.CatmullRomCurve3([
    V(-43, 5, -9), V(-36, 8, -20), V(-22, 21, -24), V(-9, 15, -18),
    V(-10, 6, -4), V(-20, 4.5, 4), V(-35, 5, 4),
  ], true, 'catmullrom', .45);
  const tangentSide = (u: number) => new THREE.Vector3().crossVectors(track.getTangentAt(u), V(0, 1, 0)).normalize();
  for (let rail = -1; rail <= 1; rail += 2) {
    const points = Array.from({ length: 161 }, (_, i) => track.getPointAt(i / 160).addScaledVector(tangentSide(i / 160), rail * .9));
    const curve = new THREE.CatmullRomCurve3(points, true);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, .25, 8, true), new THREE.MeshPhysicalMaterial({ color: C.red, roughness: .25, clearcoat: .4 }));
    mesh.castShadow = true; mesh.receiveShadow = true; world.add(mesh);
  }
  for (let i = 0; i < 90; i++) {
    const u = i / 90, p = track.getPointAt(u), side = tangentSide(u);
    bricks.beam(p.clone().addScaledVector(side, -1.3), p.clone().addScaledVector(side, 1.3), .38, .4, C.red);
  }
  for (let i = 0; i < 17; i++) {
    const p = track.getPointAt(i / 17);
    bricks.brick(p.x, .3, p.z, 2, 2, C.gray, .6);
    for (let y = .9; y < p.y - .4; y += H) {
      bricks.brick(p.x, y, p.z, 1, 1, i % 2 ? C.yellow : C.blue, Math.min(H, p.y - .4 - y), false);
    }
  }
  for (let i = 0; i < 3; i++) {
    const group = new THREE.Group(); world.add(group);
    const train = new Bricks(group);
    train.brick(0, .35, 0, 2, 2, i === 0 ? C.yellow : C.red, .8);
    train.box(-1.7, 1.15, 0, .5, 1.1, 3.5, C.yellow);
    train.box(1.7, 1.15, 0, .5, 1.1, 3.5, C.yellow);
    train.box(0, 1.15, -1.3, 2.7, 1.2, .4, C.red);
    train.cylinder(0, 1.5, -.2, .52, .7, C.yellow);
    train.finish();
    updates.push(t => {
      const u = ((t * .000035 - i * .035) % 1 + 1) % 1;
      group.position.copy(track.getPointAt(u));
      group.quaternion.setFromUnitVectors(V(0, 0, 1), track.getTangentAt(u));
    });
  }
  sign('极速飞车', -23, 27, -22, C.red);

  // Water is made from glossy blue tiles inside a brick-built pool.
  const pool = bricks.at(24, .55, -32);
  pool.brick(0, 0, 0, 14, 11, C.white, .8);
  for (let x = -11; x <= 11; x += 2) for (let z = -8; z <= 8; z += 2) {
    pool.brick(x, .8, z, 1, 1, (x + z) % 6 ? C.water : C.azure, .4, false);
  }
  for (let x = -12; x <= 12; x += 4) for (const z of [-10, 10]) pool.brick(x, .8, z, 2, 1, C.yellow, .8);
  for (let z = -8; z <= 8; z += 4) for (const x of [-13, 13]) pool.brick(x, .8, z, 1, 2, C.yellow, .8);
  const playTower = pool.at(-5, 1.2, -3);
  for (const x of [-2, 2]) for (const z of [-2, 2]) for (let row = 0; row < 4; row++) playTower.brick(x, row * H, z, 1, 1, row % 2 ? C.red : C.yellow);
  playTower.brick(0, 9.6, 0, 4, 4, C.blue, .8);
  playTower.roof(5, 5, 10.4, C.red);
  // Broad assembled slide panels, not a generic cone or tube.
  for (let i = 0; i < 8; i++) {
    const y = 10.2 - i * 1.1, z = 1 + i * 1.35;
    pool.brick(-5, y, z - 3, 2, 1, C.azure, .55, false);
    pool.brick(-7.2, y, z - 3, 1, 1, C.yellow, .9);
    pool.brick(-2.8, y, z - 3, 1, 1, C.yellow, .9);
  }
  for (const [x, z] of [[7, -5], [7, 5]]) {
    pool.brick(x, 1.2, z, 2, 3, C.red, .5);
    pool.brick(x, 1.7, z - 1, 2, 1, C.white, .8);
  }
  sign('水上乐园', 24, 19, -32, C.azure);

  const adventure = bricks.at(78, .55, -8);
  adventure.brick(0, 0, 0, 10, 9, C.sand, .8);
  adventure.at(0, .8, 0).building(7, 6, 4, [C.sand, C.brown, C.sand, C.sand]);
  adventure.roof(8, 7, 10.4, C.green);
  for (const x of [-7, 7]) {
    const t = adventure.at(x, .8, -5);
    t.building(2, 3, 5, [C.orange, C.sand]); t.roof(4, 4, 12, C.red);
  }
  adventure.box(0, .8, 6.1, 3.5, 5.8, .2, C.brown);
  sign('冒险岛', 78, 19, -8, C.forest);

  bricks.finish();
  return { world, update: (time: number) => updates.forEach(update => update(time)) };
}
