import * as THREE from 'three';
import { Bricks, COURSE as H, palette as C } from './bricks';
import { createEntrance } from './entrance';
import { createBrickStreet } from './brick-street';
import { ENTRANCE_LAYOUT } from './layout';
import { createMonkieKid } from './monkie-kid';
import { createNinjago } from './ninjago';
import { createKingdom } from './kingdom';
import { createBackPlaza } from './back-plaza';
import { createCreativeWorld } from './creative-world';
import { createLakefront } from './lakefront';
import { createRestaurantWharf } from './restaurant-wharf';
import { createLegoCity } from './lego-city';

import { createWaterWorld } from './water-world';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export type Park = { world: THREE.Group; update: (time: number) => void };
export const PARK_BOUNDS = { minX: -254, maxX: 260, minZ: -552, maxZ: 62 } as const;

export function createPark(): Park {
  const world = new THREE.Group();
  world.name = 'Lego amusement park';
  const bricks = new Bricks(world);
  const updates: ((time: number) => void)[] = [];

  // Modular baseplates: every exposed stud is real geometry, including the edges.
  const { minX, maxX, minZ, maxZ } = PARK_BOUNDS;
  bricks.box((minX + maxX) / 2, -2.6, (minZ + maxZ) / 2, maxX - minX, 1.3, maxZ - minZ, C.forest);
  for (let x = minX + 8; x <= maxX - 8; x += 12) for (let z = minZ + 8; z <= maxZ - 8; z += 12) {
    bricks.brick(x, -1.3, z, 6, 6, C.green, 1.3);
  }
  for (let x = minX + 5; x <= maxX - 5; x += 6) {
    bricks.brick(x, -2.4, maxZ - 1, 3, 1, (x - minX - 5) % 12 ? C.yellow : C.blue, .8);
  }

  // Tile the paths on the stud grid, with smooth walking surfaces and crisp seams.
  const paving = new Set<string>();
  function pave(points: number[][], width = 3, color = C.sand) {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)));
    const steps = Math.ceil(curve.getLength() * 1.5);
    for (let i = 0; i <= steps; i++) {
      const p = curve.getPointAt(i / steps);
      const x = Math.round(p.x / 2), z = Math.round(p.z / 2);
      for (let dx = -Math.floor(width / 2); dx <= Math.floor(width / 2); dx++) {
        for (let dz = -Math.floor(width / 2); dz <= Math.floor(width / 2); dz++) {
          const key = `${x + dx}:${z + dz}`;
          if (paving.has(key)) continue;
          paving.add(key);
          bricks.brick((x + dx) * 2, .12, (z + dz) * 2, 1, 1, color, .42, false);
        }
      }
    }
  }
  const { axisX, gateZ, streetFrontZ, streetRearZ } = ENTRANCE_LAYOUT;
  const approach = bricks.at(axisX, 0, 0);
  for (let z = streetRearZ; z <= gateZ + 12; z += 2) for (let x = -4; x <= 4; x += 2) {
    approach.brick(x, .12, z, 1, 1, C.sand, .42, false);
  }
  pave([[axisX, streetRearZ], [axisX, 10]], 5);
  // Continue the peach centre strip from the gate forecourt to the covered passage.
  bricks.box(axisX, .64, (streetFrontZ + gateZ - 12) / 2, 8, .035, gateZ - 12 - streetFrontZ, '#f6cdb4');
  // The east branch joins the registered DUPLO / castle streets at the hotel garden.
  pave([[60, 24], [69, 2], [67, -8]]);
  pave([[-69, 18], [-64, 4], [-65, -12]]);
  pave([[-69, 18], [-87, 11], [-108, 8], [-124, 5]]);

  world.add(createEntrance());
  world.add(createBrickStreet());
  const outer = createMonkieKid();
  const ninjago = createNinjago();
  const kingdom = createKingdom();
  const plaza = createBackPlaza();
  const creative = createCreativeWorld();
  const lakefront = createLakefront();
  const restaurantWharf = createRestaurantWharf();
  const city = createLegoCity();
  const waterWorld = createWaterWorld();
  world.add(city.world, outer.world, ninjago.world, kingdom.world, plaza.world, creative.world, lakefront.world, restaurantWharf.world, waterWorld.world);
  updates.push(city.update, outer.update, ninjago.update, kingdom.update, plaza.update, creative.update, lakefront.update, restaurantWharf.update, waterWorld.update);

  function tree(x: number, z: number, scale = 1, evergreen = false) {
    const b = bricks.at(x, .35, z, 0, scale);
    b.brick(0, 0, 0, 2, 2, C.lime, .5);
    b.brick(0, .5, 0, 1, 1, C.brown, H, false);
    b.brick(0, 2.9, 0, 1, 1, C.brown, H, false);
    if (evergreen) {
      for (let i = 0; i < 4; i++) b.brick(0, 3.5 + i * 1.3, 0, 5 - i, 5 - i, i % 2 ? C.green : C.forest, 1.3);
    } else {
      b.brick(0, 4.2, 0, 3, 3, C.forest, 1.6);
      b.brick(-1, 5.8, 0, 4, 3, C.green, 1.6);
      b.brick(0, 7.4, 0, 3, 2, C.lime, 1.6);
      b.brick(0, 9, 0, 2, 1, C.green, .8);
    }
  }
  const treePoints = [
    [-64, 20], [-59, 40], [-54, 51],
    [-40, -53], [-25, -53], [-9, -53], [10, -54], [28, -54], [46, -51], [65, -44],
    [69, -22], [93, 0], [68, 21], [67, 43], [59, 53], [43, 52], [41, 45], [34, 56],
    [-58, 27], [16, 57], [8, 12], [62, 9], [17, -16], [38, -48], [-8, -34],
    [-51, 49], [32, 49], [38, 58], [-54, 59],
  ];
  treePoints.filter(([x, z]) => z >= 20 || x < -64 || x > 70).forEach(([x, z], index) => tree(x, z, .7 + (index % 3) * .15, index % 3 === 0));

  function minifigure(x: number, z: number, shirt: string, yaw: number, scale = 1) {
    const b = bricks.at(x, .56, z, yaw, scale);
    for (const dx of [-.43, .43]) {
      b.box(dx, 0, .15, .72, 1.4, 1.05, C.blue);
      b.box(dx, 0, .48, .72, .42, .9, C.blue);
    }
    b.box(0, 1.4, 0, 1.65, 1.45, 1, shirt);
    b.cylinder(0, 2.85, 0, .35, .2, C.yellow);
    b.cylinder(0, 3.05, 0, .65, 1.05, C.yellow);
    b.cylinder(0, 4.1, 0, .32, .22, C.yellow);
    for (const dx of [-1, 1]) {
      b.beam(V(dx * .9, 2.6, 0), V(dx * 1.25, 1.65, .18), .6, .6, shirt);
      b.cylinder(dx * 1.25, 1.28, .18, .31, .42, C.yellow);
    }
    for (const dx of [-.23, .23]) b.box(dx, 3.63, .606, .13, .18, .08, C.black);
    b.box(0, 3.3, .637, .32, .08, .07, C.black);
  }
  const visitors = [[-4,41],[5,35],[-20,21],[8,16],[-18,28],[-18,25],[-22,23],[-47,16],[-49,9],[-55,-8],[-55,-19],[0,-22],[4,-33],[18,-44],[39.5,-40],[69,-31],[59,4],[49,18],[50,26],[24,34],[axisX+4,52],[axisX-4,56],[axisX-3,44],[axisX+9,45],[axisX+7,55],[axisX-6,55],[-31,35],[-29,37],[18,37],[22,38],[39,35],[40,37],[-17,37],[-14,39],[-46,41],[-47,39]];
  visitors.filter(([x, z]) => z >= 18 || x < -65 || x > 70).forEach(([x, z], i) => minifigure(x, z, [C.red, C.orange, C.white, C.pink, C.green][i % 5], i * 2.4, z >= 20 ? .36 : i % 5 === 0 ? .65 : .8));

  // Toy benches, lampposts, flower beds, and large loose 2x4 bricks by the entrance.
  for (const [x, z] of [[-64,2],[72,-18],[-29,44],[49,44]]) {
    const bench = bricks.at(x, .55, z, Math.PI / 2);
    bench.brick(0, 0, 0, 2, 1, C.black, .8, false);
    bench.brick(0, .8, 0, 3, 1, C.orange, .6);
    bench.brick(0, 1.4, -.7, 3, 1, C.orange, .8);
  }
  for (const [x, z] of [[-27,44],[39,37],[82,-48],[-54,22],[60,17],[91,-86]]) {
    bricks.brick(x, .4, z, 1, 1, C.gray, .8);
    bricks.cylinder(x, 1.2, z, .18, 5.6, C.black);
    bricks.brick(x, 6.8, z, 1, 1, C.yellow, .8);
    bricks.brick(x, 7.6, z, 2, 2, C.red, .4);
  }
  for (const [x, z] of [[20,40],[12,51],[72,4],[-58,31],[88,-110]]) {
    const flower = bricks.at(x, .35, z);
    flower.brick(0, 0, 0, 3, 2, C.lime, .8);
    for (const dx of [-2, 0, 2]) {
      flower.cylinder(dx, .8, 0, .16, 1.1, C.forest);
      flower.brick(dx, 1.9, 0, 1, 1, dx ? C.red : C.yellow, .35);
    }
  }
  bricks.at(42, .25, 57, .2).brick(0, 0, 0, 4, 2, C.red);
  bricks.at(-59, .25, 56, -.3).brick(0, 0, 0, 4, 2, C.yellow);
  bricks.finish();
  return { world, update: (time: number) => updates.forEach(update => update(time)) };
}
