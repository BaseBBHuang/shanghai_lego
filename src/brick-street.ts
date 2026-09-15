import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Bricks } from './bricks';
import { ENTRANCE_LAYOUT } from './layout';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = {
  white: '#f3f1ea', mortar: '#d2d9d4', window: '#bdccce', blue: '#1557cb',
  azure: '#188be0', navy: '#153f78', aqua: '#50ddc9', mint: '#86e8c7',
  teal: '#3fcdb2', tealDark: '#28989d', lime: '#aff220', green: '#64c825',
  yellow: '#f4da2d', lemon: '#e9ed93', cream: '#e7dfa0', red: '#da1924',
  orange: '#eaa122', purple: '#9543cf', lilac: '#c286e5', pink: '#e4bee9',
  violet: '#662497', black: '#243136', sand: '#fff0cd',
};

/** Brick Street and the angled hotel wings immediately behind the entrance. */
export function createBrickStreet() {
  const root = new THREE.Group();
  root.name = 'Brick Street and LEGOLAND Hotel';
  root.position.y = .55;
  const bricks = new Bricks(root);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, parent = root) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .38 }));
    const object = new THREE.Mesh(geometry, materials.get(color)!);
    object.name = name; object.position.set(x, y, z);
    object.castShadow = true; object.receiveShadow = true; parent.add(object);
    return object;
  }
  function polygon(points: number[][]) {
    const shape = new THREE.Shape();
    points.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
    shape.closePath(); return shape;
  }
  function profile(name: string, points: number[][], depth: number, color: string, x: number, y: number, z: number, parent = root) {
    return mesh(name, new THREE.ExtrudeGeometry(polygon(points), {
      depth, bevelEnabled: true, bevelSize: .055, bevelThickness: .055, bevelSegments: 2,
    }), color, x, y, z, parent);
  }
  function hipRoof(name: string, x: number, y: number, z: number, w: number, d: number, h: number, colors: string[], ridge = .42, leftFrontColor?: string, assembly?: { root: THREE.Group; bricks: Bricks }) {
    const points = [V(-w / 2, 0, -d / 2), V(w / 2, 0, -d / 2), V(w / 2, 0, d / 2), V(-w / 2, 0, d / 2), V(-w * ridge / 2, h, 0), V(w * ridge / 2, h, 0)];
    const faces = [[0, 4, 5, 1], [1, 5, 2], [2, 5, 4, 3], [3, 4, 0]];
    faces.forEach((face, i) => {
      const sections = i === 2 && leftFrontColor ? [
        { points: [points[2], points[5], V(0, h, 0), V(0, 0, d / 2)], color: colors[2 % colors.length] },
        { points: [V(0, 0, d / 2), V(0, h, 0), points[4], points[3]], color: leftFrontColor },
      ] : [{ points: face.map(index => points[index]), color: colors[i % colors.length] }];
      for (const section of sections) {
        const vertices: number[] = [];
        for (let j = 1; j < section.points.length - 1; j++) for (const point of [section.points[0], section.points[j], section.points[j + 1]]) vertices.push(...point.toArray());
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); geometry.computeVertexNormals();
        mesh(name, geometry, section.color, x, y, z, assembly?.root);
      }
    });
    (assembly?.bricks ?? bricks).box(x, y - .28, z, w, .3, d, colors[0]);
  }
  function studPlate(b: Bricks, x: number, y: number, z: number, width: number, depth: number, color: string, pitch = 1.55) {
    b.box(x, y, z, width, .42, depth, color);
    for (let px = -width / 2 + pitch / 2; px < width / 2; px += pitch) {
      for (let pz = -depth / 2 + pitch / 2; pz < depth / 2; pz += pitch) b.cylinder(x + px, y + .42, z + pz, .38, .22, color);
    }
  }
  // Facade panels have recessed, framed windows and fine seams between the color fields.
  function panel(b: Bricks, x: number, y: number, z: number, color: string, width = 1.77, height = 1.53) {
    b.box(x, y, z, width, height, .18, color);
    b.box(x, y + height * .4, z + .12, width * .48, height * .34, .065, color === C.white ? C.mortar : C.white);
    b.box(x, y + height * .43, z + .16, width * .35, height * .23, .04, color === C.white ? C.window : '#d9edf0');
  }
  function label(text: string, x: number, y: number, z: number, width: number, fill: string, ink = '#ffffff', border = '#ffffff') {
    const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    function draw() {
      const ctx = canvas.getContext('2d')!; ctx.clearRect(0, 0, 1024, 192);
      ctx.fillStyle = border; ctx.beginPath(); ctx.roundRect(3, 3, 1018, 186, 90); ctx.fill();
      ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(13, 13, 998, 166, 80); ctx.fill();
      ctx.fillStyle = ink; ctx.font = '800 106px "Noto Sans SC", "PingFang SC", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 512, 100, 920); texture.needsUpdate = true;
    }
    draw(); void document.fonts.load('800 106px "Noto Sans SC"').then(draw, () => {});
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, toneMapped: false, depthWrite: false, depthTest: false }));
    sprite.name = text; sprite.position.set(x, y, z); sprite.scale.set(width, width * 192 / 1024, 1); sprite.renderOrder = 3; root.add(sprite);
  }

  bricks.box(-1, -.015, 26, 107, .13, 34, C.sand);

  // Continuous blue-and-white street frontage, with an actual open passage under the bridge.
  const street = bricks.at(0, 0, 0);
  const { axisX, passageWidth, streetFrontZ, streetRearZ } = ENTRANCE_LAYOUT;
  const passageLeft = axisX - passageWidth / 2, passageRight = axisX + passageWidth / 2;
  const wallZ = (streetFrontZ + streetRearZ) / 2, wallDepth = streetFrontZ - streetRearZ;
  street.box((-51 + passageLeft) / 2, .13, wallZ, passageLeft + 51, 12.35, wallDepth, C.mortar);
  street.box((passageRight + 4) / 2, .13, wallZ, 4 - passageRight, 12.35, wallDepth, C.mortar);
  street.box(axisX, 4.55, wallZ, passageWidth, 7.93, wallDepth, C.mortar);
  for (const x of [passageLeft - .1, passageRight + .1]) {
    street.box(x, .13, streetFrontZ - .35, .8, 4.42, .9, C.yellow);
    street.box(x, .13, streetFrontZ - .25, .9, 1.05, 1.05, C.black);
  }
  street.box(axisX, 4.4, streetFrontZ + .13, passageWidth + .6, .45, .48, C.blue);
  street.box(-23.5, 12.42, 25, 55.3, .4, 14.55, C.white);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 29; col++) {
    const x = -50.15 + col * 1.86, y = .35 + row * 1.68;
    if (x + .885 > passageLeft && x - .885 < passageRight && y < 4.55) continue;
    let color: string = C.white;
    if ((col === 0 && row < 6) || (col === 6 && row > 1 && row < 6) || (row === 3 && col < 16) || (row === 1 && col >= 7 && col <= 14) || (col === 13 && row < 5)) color = C.blue;
    if ((col >= 17 && col <= 21 && row >= 2 && row <= 5) || (col >= 26 && row >= 1 && row <= 5)) color = C.mint;
    if ((col === 9 && row === 3) || (col === 18 && row === 5)) color = C.aqua;
    panel(street, x, y, 32.1, color);
  }
  // Side and rear walls continue the colored window grid around the corners.
  const streetSide = street.at(-51.1, 0, 25, -Math.PI / 2);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 7; col++) panel(streetSide, -5.58 + col * 1.86, .35 + row * 1.68, 0, col === 2 || row === 2 ? C.blue : C.white);
  const streetRear = street.at(-23.5, 0, 17.88, Math.PI);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 29; col++) {
    const x = -26.65 + col * 1.86;
    const worldX = -23.5 - x;
    if (worldX + .885 > passageLeft && worldX - .885 < passageRight && row < 3) continue;
    panel(streetRear, x, .35 + row * 1.68, 0, row === 3 ? C.blue : C.white);
  }
  street.box(-42.3, 12.85, 24.4, 16.5, .3, 13.1, C.lime);
  street.box(-17.5, 12.85, 24.4, 31.9, .3, 13.1, C.lime);
  street.box(-24.7, 12.98, 18.4, 45.9, .35, .55, C.navy);
  street.box(-40, 12.98, 31.3, 22, .34, .55, C.navy);
  street.box(-19, 12.98, 31.3, 8.5, .34, .55, C.navy);

  // Wide, overlapping turquoise roof planes; the front hip has a lime left facet.
  hipRoof('Broad turquoise rear roof', -31, 17.1, 23, 24, 12, 3.4, [C.aqua, C.teal, C.teal, C.tealDark], .22);
  hipRoof('Lower mint and lime roof', -28.5, 13.25, 28.1, 17, 9.2, 5, [C.aqua, C.teal, C.aqua, C.lime], .35, C.lime);
  for (const [x, y, z] of [[-32, 20.5, 23], [-29.5, 20.5, 23], [-30.8, 18.25, 27.2], [-27.5, 18.25, 27.2], [-25, 18.25, 27.2]]) street.cylinder(x, y, z, .43, .22, C.teal);
  street.box(-32.2, 18.7, 25.1, 2.2, .5, 1.8, C.tealDark);
  street.box(-32.2, 19.2, 25.1, 1.6, .55, 1.25, C.tealDark);
  street.box(-32.2, 19.75, 25.1, .9, .6, .7, C.tealDark);
  street.cylinder(-32.2, 20.35, 25.1, .16, 1.1, C.tealDark);
  // The thin blue finial and tall teal corner roof anchor the left end of the row.
  const tealTower = mesh('Tapered teal corner tower', new THREE.CylinderGeometry(.3, 1, 7.5, 4), C.tealDark, -47.6, 17.05, 25.4);
  tealTower.geometry.rotateY(Math.PI / 4); tealTower.scale.set(6.5 / Math.SQRT2, 1, 8.9 / Math.SQRT2);
  street.box(-47.6, 13.02, 25.4, 6.8, .3, 9.2, C.blue);
  street.cylinder(-48, 20.7, 25.3, .7, 4, C.blue);
  street.cylinder(-48, 24.7, 25.3, 1.05, .4, C.azure);
  street.box(-50.9, 0, 29, .5, 11.7, 5.8, C.yellow);
  label('积木街道', -29, 10.25, 33.4, 18.7, '#ef8724');

  // The rear extension has a grey-rimmed lime roof, as in the top-left of the reference.
  street.box(-36, .15, 12.4, 17, 8.8, 11.2, C.white);
  street.box(-36, 8.95, 12.4, 17.6, .48, 11.8, '#aeb5a7');
  street.box(-36, 9.44, 12.4, 15.5, .12, 9.7, C.lime);
  for (const x of [-42.3, -29.7]) street.box(x, 9.56, 12.4, .5, .25, 9.7, C.green);

  // The purple wing fans out from the aqua-capped corner of the warm front block.
  const hotel = bricks.at(0, 0, 0);
  hotel.box(17.5, .13, 25, 27, 13.9, 14, C.white);
  hotel.box(24, .13, 13.5, 18, 13.9, 9, C.white);
  hotel.box(18, 14.03, 25, 28, .4, 14.4, C.cream);
  hotel.box(24, 14.03, 13.5, 18.4, .4, 9.4, C.cream);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 14; col++) panel(hotel, 5.2 + col * 1.84, 1.45 + row * 1.69, 32.11, C.white, 1.74);
  for (let i = 0; i < 10; i++) hotel.box(5.5 + i * 2.54, .2, 32.15, 2.45, 2.3, .3, [C.yellow, C.orange, C.red, C.lime, C.white][i % 5]);
  hotel.box(17.5, 3, 32.26, 26.9, .55, .4, C.mint);
  // Oversized red, purple and lemon window fields punctuate the smaller white grid.
  const coloredBays = [[20.3, 4.95, 4.8, 7.1, C.red], [26.2, 4.95, 2.2, 7.1, C.lilac], [29, 6.8, 1.8, 5.15, C.purple]] as const;
  for (const [x, y, w, h, color] of coloredBays) {
    hotel.box(x, y, 32.35, w + .45, h + .4, .35, C.white);
    hotel.box(x, y + .2, 32.57, w, h, .2, color);
    for (let row = 0; row < 4; row++) {
      hotel.box(x + (row % 2 ? -.5 : .45) * w / 3, y + .6 + row * 1.6, 32.7, w * .57, .84, .12, row === 1 ? C.yellow : '#d3cddd');
      hotel.box(x + w * .28, y + .77 + row * 1.6, 32.8, w * .18, .45, .08, color === C.red ? '#9c2226' : C.lemon);
    }
  }
  // Black-and-white stripes beside the tall red/yellow/orange entrance tower.
  hotel.box(7.2, 2.85, 32.48, 5.75, 11.1, .44, C.white);
  for (let i = 0; i < 12; i++) hotel.box(7.2, 3 + i * .88, 32.74, 5.75, .37, .18, C.black);
  for (const x of [4.1, 10.3]) hotel.box(x, 3, 32.76, .49, 11, .35, C.lemon);
  for (let i = 0; i < 9; i++) hotel.box(7.2, 3.15 + i * 1.15, 33.05, 1.6, 1.14, .68, i % 2 ? C.red : C.yellow);
  hotel.box(3.8, 5.9, 31.8, 2.2, 9.1, 2.2, C.lemon);
  hotel.box(3.8, 15, 31.8, 2.45, 2, 2.4, C.yellow);
  mesh('Lime hotel roof crayon', new THREE.ConeGeometry(1.18, 4.7, 12), C.green, 3.8, 19.35, 31.8);
  hotel.cylinder(3.8, 17.05, 31.8, 1.18, .3, C.lime);
  profile('Cream folded hotel roof', [[-4.5, 0], [4.5, 0], [3, 2.35], [-3.5, 2.6]], 6.8, C.lemon, 6, 14.45, 20.7);
  for (const x of [3.6, 6.2]) hotel.cylinder(x, 17.02, 23.8, .55, .24, C.cream);

  const towerColors = [C.yellow, C.orange, C.red, C.yellow, C.red, C.orange, C.red, C.yellow];
  for (let row = 0; row < towerColors.length; row++) {
    const y = 2.9 + row * 2.08;
    hotel.box(13.8, y, 30.7, 5.5, 2.04, 5.9, towerColors[row]);
    for (const x of [12.45, 15.05]) {
      const stud = mesh('Tower face stud', new THREE.CylinderGeometry(.42, .42, .12, 16), towerColors[row], x, y + 1.05, 33.72);
      stud.rotation.x = Math.PI / 2;
    }
  }
  hotel.box(13.8, 19.54, 30.7, 5.5, 3.4, 5.9, C.orange);
  hipRoof('Golden studded hotel tower cap', 13.8, 22.9, 29.2, 10.6, 9.2, 2.9, [C.yellow, '#d49722', C.orange, '#f1b82c'], .48);
  for (const x of [12.2, 15.4]) hotel.cylinder(x, 25.78, 29.2, .62, .26, x < 14 ? C.orange : C.yellow);
  // Recessed green doorway below the tower and its striped canopy supports.
  hotel.box(13.8, .14, 33, 7.2, .38, 6.2, C.orange);
  hotel.box(13.8, .54, 32.3, 4.8, 2.25, .5, '#245a24');
  hotel.box(13.8, 2.78, 33.8, 7.4, .44, 3.5, C.green);
  for (const x of [10.8, 16.8]) for (let i = 0; i < 6; i++) hotel.box(x, .4 + i * .38, 35, .24, .38, .27, i % 2 ? C.red : C.yellow);

  // Low multicolored folded blocks run across the front roof to the lavender corner stack.
  for (const [x, w, color, top] of [[20, 4.3, C.orange, 2.3], [23.4, 2.5, C.yellow, 2.8], [25.65, 2, C.lime, 2.8], [28.35, 3.4, C.red, 2.7]] as const) {
    profile('Color block on hotel roof', [[-w / 2, 0], [w / 2, 0], [w / 2, top * .55], [w * .16, top], [-w / 2, top]], 5.3, color, x, 14.45, 27.3);
    hotel.cylinder(x - .3, 14.45 + top, 29.3, .48, .22, color);
  }
  for (let row = 0; row < 6; row++) hotel.box(32.4, 2.9 + row * 2.63, 31.75, 4.5, 2.6, 4.1, [C.purple, C.lilac, C.pink, C.lilac, C.pink, C.lilac][row]);
  studPlate(hotel, 32.4, 18.7, 31.75, 3.25, 3.4, C.aqua);
  hotel.box(32.4, 17.8, 31.75, 3.25, .9, 3.4, C.aqua);

  // All wing geometry shares this pivot so windows, piers and roof follow the footprint.
  const wingRoot = new THREE.Group();
  wingRoot.name = 'Diagonal purple hotel wing';
  wingRoot.position.set(32.4, 0, 31.75);
  wingRoot.rotation.y = -Math.PI * 35 / 180;
  root.add(wingRoot);
  const wing = new Bricks(wingRoot);
  const wingAssembly = { root: wingRoot, bricks: wing };
  const wingLength = 38;
  wing.box(-5.5, -.015, -18, 20, .13, 45, C.sand);
  wing.box(-5.5, .13, -wingLength / 2, 10.2, 2.97, wingLength, C.navy);
  wing.box(-5.5, 3.1, -wingLength / 2, 11, 13.5, wingLength, C.white);
  wing.box(-5.5, 3.13, -wingLength / 2, 11.5, .62, wingLength + .5, C.blue);
  wing.box(-5.5, 16.58, -wingLength / 2, 11.5, .35, wingLength + .5, C.cream);
  const east = wing.at(.08, 0, -wingLength / 2, Math.PI / 2);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 21; col++) {
    let color: string = C.white;
    if ((col >= 3 && col <= 6) || (col >= 12 && col <= 15)) color = C.pink;
    if ((col === 0 || col === 10 || col === 20) && row < 4) color = C.purple;
    if ((col === 9 || col === 19) && row > 1 && row < 6) color = col === 19 ? C.red : C.blue;
    panel(east, -18.1 + col * 1.81, 4.1 + row * 1.7, 0, color, 1.72, 1.57);
  }
  for (let i = 0; i < 7; i++) {
    const z = -1.2 - i * 5.9;
    wing.box(.28, .15, z, 2.1, 4.65, 2.15, i % 2 ? C.purple : C.violet);
    wing.box(-.02, 4.8, z, 1.55, 1.1, 2.15, C.lilac);
    if (i < 6) wing.box(-.1, .5, z - 2.9, .36, 2.15, 3.4, [C.orange, C.blue, C.white, C.red][i % 4]);
  }
  const west = wing.at(-11.08, 0, -wingLength / 2, -Math.PI / 2);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 21; col++) panel(west, -18.1 + col * 1.81, 6.7 + row * 1.8, 0, col % 5 === 0 ? C.lilac : C.white);
  const end = wing.at(-5.5, 0, -wingLength - .11, Math.PI);
  const front = wing.at(-5.5, 0, .11);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 6; col++) {
    panel(end, -4.55 + col * 1.82, 4.1 + row * 1.7, 0, col === 0 || col === 5 ? C.lilac : C.white);
    panel(front, -4.55 + col * 1.82, 4.1 + row * 1.7, 0, C.lilac);
  }
  for (let i = 0; i < 6; i++) {
    const z = -3.4 - i * 6.25;
    hipRoof('Lilac folded roof block', -2.6, 16.95, z, 5.8, 6, i % 2 ? 3.9 : 2.7, [C.pink, C.purple, C.lilac, C.pink], .6, undefined, wingAssembly);
    wing.cylinder(-2.6, 16.95 + (i % 2 ? 3.9 : 2.7), z, .57, .23, C.lilac);
    profile('Inside purple roof parapet', [[-1.6, 0], [1.6, 0], [1.6, 1.65], [.8, 2.8], [-1.6, 2.8]], 2.6, i % 2 ? C.purple : C.pink, -9.4, 16.95, z - 1.4, wingRoot);
  }
  // Tall red and blue toy crayons, and a pink finial with the yellow curled ornament.
  mesh('Red roof crayon', new THREE.CylinderGeometry(.85, 2.9, 7.5, 6), C.red, 27.8, 18.2, 20.4);
  mesh('Blue roof crayon', new THREE.CylinderGeometry(.85, 3.1, 6.8, 4), '#243ede', -2.6, 23, -33.5, wingRoot).rotation.y = Math.PI / 4;
  profile('Tall pink roof finial', [[-2.3, 0], [2.3, 0], [1.25, 5.6], [-.6, 6.6]], 3.2, C.lilac, -9.2, 19.1, -37.5, wingRoot);
  wing.cylinder(-9.2, 25.7, -35.9, .36, 2.2, C.yellow);
  const curl = mesh('Yellow curled roof ornament', new THREE.TorusGeometry(.8, .3, 10, 24, Math.PI * 1.7), C.yellow, -8.92, 28.02, -35.9, wingRoot);
  curl.rotation.z = -.45;
  wing.finish();
  // A little golden minifigure stands on the roof to the left of the hotel name.
  const statue = hotel.at(6.8, 17.15, 23.4, 0, .85);
  for (const x of [-.32, .32]) statue.box(x, 0, 0, .54, 1.25, .7, '#bd771c');
  statue.box(0, 1.25, 0, 1.35, 1.5, .9, '#ce891e');
  statue.cylinder(0, 2.75, 0, .52, .85, '#ca8120');
  statue.cylinder(0, 3.6, 0, .3, .18, C.orange);
  for (const x of [-.9, .9]) statue.box(x, 1.3, 0, .42, 1.35, .58, '#bd771c');
  label('乐高乐园酒店', 15, 22.15, 35, 21.5, '#f3d431', '#151f1e', '#344931');

  // Turquoise pool and pale coping tucked into the hotel's roof terrace.
  const pool = new THREE.Shape();
  pool.moveTo(-3.15, -2.5); pool.bezierCurveTo(-3.85, -6.25, 3.85, -6.25, 3.15, -2.5);
  pool.bezierCurveTo(2.4, -.5, 3.8, 1, 3.5, 3.35); pool.bezierCurveTo(3.2, 6, -3.4, 6, -3.5, 3.3);
  pool.bezierCurveTo(-3.8, .9, -2.4, -.7, -3.15, -2.5); pool.closePath();
  const coping = mesh('Pool coping', new THREE.ShapeGeometry(pool, 32), '#edf2c3', 23.4, 14.58, 12.8);
  coping.rotation.x = -Math.PI / 2; coping.scale.set(1.16, 1.13, 1);
  const water = mesh('Aqua rooftop pool', new THREE.ShapeGeometry(pool, 32), '#63e0d7', 23.4, 14.61, 12.8);
  water.rotation.x = -Math.PI / 2;
  for (const [x, z] of [[20.9, 10.4], [25.2, 10.8], [22.5, 14.9], [25.1, 15.8]]) hotel.box(x, 14.64, z, 1.6, .02, .22, '#a3f3e7');

  // Low blue-roof shop on the left, topped with oversized red and green toy bricks.
  const shop = bricks.at(-38, 0, 39.4);
  shop.box(0, .14, 0, 12.9, .3, 6.65, C.lemon);
  shop.box(0, .44, 0, 11.8, 4.5, 5.6, C.mint);
  for (const x of [-5.65, 5.65]) shop.box(x, .44, 2.9, .65, 4.5, .65, C.lime);
  shop.box(0, .44, 2.86, 2.8, 3.15, .18, '#3e634c');
  shop.box(0, 3.6, 3, 3.2, .65, .25, C.yellow);
  for (const x of [-3.65, 3.65]) {
    shop.box(x, 1.35, 2.95, 2.2, 2.2, .25, C.yellow);
    shop.box(x, 1.58, 3.12, 1.62, 1.74, .14, x < 0 ? C.azure : C.aqua);
    shop.box(x, 1.58, 3.24, .18, 1.74, .09, C.white);
  }
  studPlate(shop, 0, 4.97, 0, 13.6, 7.2, C.blue, 1.1);
  shop.box(0, 4.35, 3.35, 14.1, .32, 1.4, C.azure);
  for (let i = 0; i < 16; i++) shop.box(-6.5 + i * .85, 4.63, 3.63, .1, .55, .07, C.aqua);
  studPlate(shop, -3, 5.39, -.7, 2.7, 3.7, C.red);
  shop.box(-3, 5.81, -.7, 2.7, 1.55, 3.7, C.red);
  studPlate(shop, -3, 7.36, -.7, 2.7, 3.7, C.red);
  shop.box(.65, 5.4, -1.15, 2.8, 2.5, 2.6, C.lime);
  shop.cylinder(.65, 7.9, -1.15, .65, .3, C.lime);
  studPlate(shop, 3.1, 5.4, 1.25, 3.5, 1.8, C.red, 1.1);
  // Two adjoining pastel ticket pavilions in front of the main white facade.
  for (const [x, color, cap] of [[-7.2, C.lilac, C.purple], [-1.1, C.aqua, C.mint]] as const) {
    const kiosk = bricks.at(x, .13, 37.9);
    kiosk.box(0, 0, 0, 5.4, 3.9, 4.6, color);
    kiosk.box(0, .2, 2.38, 3.75, 2.45, .16, C.white);
    kiosk.box(0, .5, 2.51, 3.12, 1.85, .12, '#607b96');
    kiosk.box(0, .5, 2.64, .22, 1.85, .08, color);
    kiosk.box(0, 1.05, 2.67, 3.45, .2, .52, cap);
    studPlate(kiosk, 0, 3.9, 0, 6, 5.1, cap, 1.15);
    for (let i = 0; i < 6; i++) kiosk.box(-2.5 + i, 3.23, 2.78, .93, .6, .38, i % 2 ? C.white : color);
  }

  // The freestanding striped toy gateway in front of the hotel carries a tiny blue pavilion.
  const pavilion = bricks.at(30.8, .13, 40.6);
  const stripes = [C.blue, C.mint, C.yellow, C.black, C.red, C.orange, C.aqua];
  for (const x of [-1.5, 1.5]) for (let i = 0; i < stripes.length; i++) pavilion.box(x, i * .62, 0, 1.25, .62, 1.8, stripes[i]);
  pavilion.box(0, 4.34, 0, 5.15, 1.25, 2.4, C.blue);
  pavilion.box(0, 4.64, 1.24, 1.7, 1.28, .16, C.black);
  pavilion.box(0, 4.83, 1.34, .99, .87, .1, C.white);
  const eye = mesh('Pavilion gateway eye', new THREE.CylinderGeometry(.27, .27, .08, 20), C.black, 30.8, 5.38, 42.02); eye.rotation.x = Math.PI / 2;
  mesh('Rounded red pavilion rim', new RoundedBoxGeometry(9.3, .68, 7.5, 4, .75), C.red, 30.8, 6.04, 40.6);
  mesh('Green pavilion terrace', new RoundedBoxGeometry(8.1, .32, 6.3, 4, .6), C.green, 30.8, 6.53, 40.6);
  pavilion.box(0, 6.74, 0, 3.9, .23, 3.8, C.white);
  for (const x of [-1.45, 1.45]) for (const z of [-1.2, 1.2]) pavilion.box(x, 6.97, z, .23, 1.75, .23, C.yellow);
  hipRoof('Blue miniature pavilion roof', 30.8, 8.84, 40.6, 5.5, 4.7, 2.3, [C.blue, C.azure, C.blue, C.azure], .1);
  for (const x of [28.45, 33.15]) {
    bricks.box(x, 8.65, 42.6, .27, .65, .28, C.white);
    bricks.box(x, 9.3, 42.6, .55, .24, .3, C.white);
  }
  pavilion.cylinder(0, 11.14, 0, .2, .5, C.yellow);

  // Planting fits into the courtyards, keeping the entrance and the covered passage open.
  function tree(x: number, z: number, scale = 1) {
    const b = bricks.at(x, .14, z, 0, scale);
    b.cylinder(0, 0, 0, .25, 2.2, '#87a64a');
    const crown = mesh('Street tree crown', new THREE.IcosahedronGeometry(1.9 * scale, 1), '#79cb36', x, 3.35 * scale, z);
    crown.scale.set(.8, 1.25, .85);
  }
  for (const [x, z, scale] of [[8.7, 40, .8], [12.2, 42.3, .8], [39.8, 41.5, .95], [47, 24, .85], [-51.7, 37.2, 1.1], [10, 16, 1.1]]) tree(x, z, scale);
  for (const [x, z] of [[-51.5, 25], [43, 28], [53, 12]]) {
    bricks.box(x, .14, z, 2.2, .45, 6.7, C.green);
    for (const dz of [-2.2, 0, 2.2]) mesh('Low courtyard shrub', new THREE.IcosahedronGeometry(1.05, 1), C.lime, x, 1.3, z + dz);
  }
  bricks.finish();
  return root;
}
