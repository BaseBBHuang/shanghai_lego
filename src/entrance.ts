import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import entranceFont from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { Bricks } from './bricks';
import { ENTRANCE_LAYOUT } from './layout';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = {
  blue: '#0084cb', teal: '#34c9b0', tealDark: '#139f94',
  red: '#d82428', redDark: '#ad1420', white: '#fffdf1', glass: '#8be4ed',
  gray: '#adb9b6', stone: '#9aafb9', stoneLight: '#c4d0ca', yellow: '#f5cc39',
  cream: '#f8e5a8', brown: '#673e23', black: '#202a31', green: '#43c32c',
};

/** The two different sculptures and the suspended sign in the supplied entrance map. */
export function createEntrance() {
  const group = new THREE.Group();
  group.name = 'Shanghai LEGOLAND entrance';
  group.position.set(ENTRANCE_LAYOUT.axisX, .55, ENTRANCE_LAYOUT.gateZ);
  const bricks = new Bricks(group);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  function material(color: string) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: .38, metalness: 0 }));
    return materials.get(color)!;
  }
  function mesh(name: string, geometry: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0) {
    const object = new THREE.Mesh(geometry, material(color));
    object.name = name; object.position.set(x, y, z);
    object.castShadow = true; object.receiveShadow = true;
    group.add(object);
    return object;
  }
  function outline(points: number[][]) {
    const shape = new THREE.Shape();
    points.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
    shape.closePath();
    return shape;
  }
  function relief(name: string, points: number[][], depth: number, color: string, x: number, y: number, z: number) {
    return mesh(name, new THREE.ExtrudeGeometry(outline(points), {
      depth, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .045, bevelThickness: .045,
    }), color, x, y, z);
  }
  function pipe(name: string, points: THREE.Vector3[], radius: number, color: string) {
    return mesh(name, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), Math.max(32, points.length * 6), radius, 10, false), color);
  }
  function ball(name: string, x: number, y: number, z: number, radius: number, color: string) {
    return mesh(name, new THREE.SphereGeometry(radius, 20, 14), color, x, y, z);
  }
  function groundShape(shape: THREE.Shape) {
    const geometry = new THREE.ShapeGeometry(shape, 48);
    // Map Y points forwards after a +90° rotation, so reverse the surface to face up.
    const index = geometry.getIndex()!, normals = geometry.getAttribute('normal');
    for (let i = 0; i < index.count; i += 3) {
      const b = index.getX(i + 1);
      index.setX(i + 1, index.getX(i + 2)); index.setX(i + 2, b);
    }
    for (let i = 0; i < normals.count; i++) normals.setZ(i, -1);
    geometry.rotateX(Math.PI / 2);
    return geometry;
  }

  // The pale approach widens towards the viewer, with a curved peach centre strip.
  const apron = new THREE.Shape();
  apron.moveTo(-31, 14); apron.bezierCurveTo(-26, 7, -24, 0, -23, -12);
  apron.lineTo(23, -12); apron.bezierCurveTo(24, 0, 26, 7, 31, 14); apron.closePath();
  mesh('Cream entrance forecourt', groundShape(apron), '#fff3cc', 0, .06, 0);
  const path = new THREE.Shape();
  path.moveTo(-8, 14); path.bezierCurveTo(-8.5, 8, -4, 3, -4, -4);
  path.lineTo(-4, -12); path.lineTo(4, -12); path.lineTo(4, -4);
  path.bezierCurveTo(4, 3, 6, 10, 6, 14); path.closePath();
  mesh('Peach approach path', groundShape(path), '#f6cdb4', 0, .12, 0);

  // Left support: grey ground floor, cyan double doors, striped upper storey and blue studs.
  const left = bricks.at(-18, .1, 0);
  left.box(0, 0, 0, 6.2, .32, 5.5, C.gray);
  left.box(0, .32, -.4, 5.9, 3.2, 4.6, C.gray);
  for (const x of [-2.5, 2.5]) left.box(x, .25, 2.45, .68, 3.45, 1, C.stoneLight);
  left.box(0, .34, 2.56, 3.25, 2.96, .18, '#459ba8');
  for (const x of [-.81, .81]) {
    left.box(x, .4, 2.72, 1.51, 2.85, .16, C.glass);
    left.box(x - .45, .55, 2.82, .13, 2.5, .03, '#c3f7f5');
  }
  left.box(0, .4, 2.84, .11, 2.86, .1, C.white);
  left.box(0, 3.36, 0, 6.75, .42, 5.9, C.cream);
  left.box(0, 3.78, 0, 6.15, 2.3, 5.15, C.white);
  for (const x of [-2.25, 0, 2.25]) left.box(x, 3.84, 2.65, .9, 2.14, .25, C.red);
  for (const z of [-1.65, .25, 2.05]) left.box(-3.12, 3.84, z, .18, 2.14, .83, C.red);
  left.box(3.12, 3.84, 0, .18, 2.14, 5.1, C.cream);
  left.box(0, 6.08, 0, 6.85, .48, 5.9, C.blue);
  for (let x = -2.7; x <= 2.7; x += 1.35) for (let z = -2.2; z <= 2.2; z += 1.45) {
    left.cylinder(x, 6.56, z, .37, .27, C.blue);
  }

  // A red stepped pedestal supports the circular observation platform.
  const pedestal = bricks.at(-19.1, 6.6, -.5);
  pedestal.box(0, 0, 0, 2.7, .6, 2.4, C.redDark);
  pedestal.box(.2, .6, 0, 1.9, .75, 1.9, C.red);
  pedestal.box(-.1, 1.35, 0, 1.4, 1.15, 1.5, C.redDark);
  pedestal.box(.18, 2.5, 0, 1.85, .65, 1.6, C.red);
  for (const [x, y, z] of [[-1, .65, .9], [.55, 1.8, .72], [-.5, 2.9, .7]]) pedestal.cylinder(x, y, z, .42, .28, C.red);
  mesh('Turquoise platform bowl', new THREE.CylinderGeometry(2.45, 1.8, 1.2, 48), C.teal, -19.1, 10.35, -.5);
  bricks.cylinder(-19.1, 10.85, -.5, 2.65, .35, C.tealDark);
  bricks.cylinder(-19.1, 11.2, -.5, 2.68, .24, C.teal);
  for (let i = 0; i < 9; i++) {
    const angle = i / 8 * Math.PI - Math.PI / 2;
    const x = -19.1 + Math.sin(angle) * 2.18, z = -.5 + Math.cos(angle) * 2.18;
    const slot = mesh('Platform window', new THREE.BoxGeometry(.45, .3, .075), '#267f83', x, 10.34, z);
    slot.rotation.y = angle;
  }

  // Open, banked slide channel: floor and raised edges follow the same descending helix.
  const slidePoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = i / 100, angle = .8 + t * Math.PI * 1.55;
    const radius = 2.55 + t * 1.45;
    slidePoints.push(V(-19.1 + Math.sin(angle) * radius, 10.9 - t * 7.7, -.5 + Math.cos(angle) * radius));
  }
  // The channel cross-section has real thickness and a low wall on either side.
  const section = [[-.62, .32], [-.62, -.12], [.62, -.12], [.62, .32], [.48, .32], [.48, 0], [-.48, 0], [-.48, .32]];
  const positions: number[] = [], indices: number[] = [];
  slidePoints.forEach((point, i) => {
    const outward = V(point.x + 19.1, 0, point.z + .5).normalize();
    for (const [width, height] of section) positions.push(point.x + outward.x * width, point.y + height, point.z + outward.z * width);
    if (i === 0) return;
    for (let j = 0; j < section.length; j++) {
      const a = (i - 1) * section.length + j, b = (i - 1) * section.length + (j + 1) % section.length;
      indices.push(a, b, b + section.length, a, b + section.length, a + section.length);
    }
  });
  const slideGeometry = new THREE.BufferGeometry();
  slideGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  slideGeometry.setIndex(indices); slideGeometry.computeVertexNormals();
  mesh('Spiral slide with open channel', slideGeometry, C.teal).material.side = THREE.DoubleSide;

  // The little red-flag figure is visible above the left platform in the reference.
  const lookout = bricks.at(-19.1, 11.44, -.45);
  for (const x of [-.23, .23]) lookout.box(x, 0, 0, .38, .75, .54, x < 0 ? C.red : C.blue);
  lookout.box(0, .75, 0, 1.02, .94, .62, '#40b940');
  lookout.cylinder(0, 1.69, 0, .44, .63, '#fbd232');
  lookout.box(0, 2.31, -.06, 1.03, .18, .8, C.red);
  lookout.box(.14, 2.49, -.13, .62, .2, .57, C.red);
  for (const x of [-.16, .16]) lookout.box(x, 2.03, .425, .1, .12, .04, C.black);
  lookout.beam(V(.5, 1.48, 0), V(.89, 1.07, .06), .3, .32, '#40b940');
  lookout.cylinder(.98, 1.03, .06, .17, 3.08, '#8c683b');
  lookout.box(1.55, 3.29, .06, 1.2, .66, .09, C.red);
  lookout.box(1.95, 3.16, .06, .58, .36, .09, C.red);

  // Right support: offset red leg, cream arch, white teeth and an expressive brown face.
  const right = bricks.at(18, .1, .25);
  right.box(-2.1, 0, .35, 1.65, .45, 2.4, C.black);
  right.box(-2.02, .45, 0, 1.21, 2.05, 1.8, C.redDark);
  right.box(-2.2, 2.5, 0, 1.44, 2.7, 2.4, C.red);
  right.box(-1.9, 5.2, -.1, 1.9, 1.25, 2.7, C.red);
  right.box(-.25, 2.6, .5, 4.32, 3.45, 3.4, C.redDark);
  right.box(-.25, 2.83, 2.25, 4.23, 3.1, .25, C.red);
  relief('Left white tooth panel', [[-1.85, 2.99], [-.24, 2.99], [-.24, 5.62], [-1.64, 5.62]], .17, C.white, 18, .1, 2.64);
  relief('Right white tooth panel', [[.08, 2.99], [1.48, 2.99], [1.84, 5.62], [.2, 5.62]], .17, C.white, 18, .1, 2.64);
  right.box(2.24, .35, .23, 1.12, 2.5, 2.5, C.cream);
  right.box(5.25, .35, .23, 1.08, 2.5, 2.5, C.cream);
  right.box(3.73, 2.45, .23, 4.12, 1.02, 2.7, C.cream);
  right.box(4.86, .35, -.1, .8, 1.6, .5, C.black);
  right.box(3.77, 3.25, .3, 4.2, 1.83, 2.8, '#238f28');
  for (let i = 0; i < 12; i++) right.box(1.85 + i * .35, 3.25, 1.77, .23, 1.84, .18, C.green);
  relief('Brown character face', [[-3.02, 6.1], [2.35, 6.1], [2.57, 7.06], [1.66, 7.94], [-2.67, 8.2]], 3.1, C.brown, 18, .1, -.2);
  relief('Sweeping yellow eyebrow roof', [[-3.75, 8.23], [-3.58, 8.82], [-2.2, 8.9], [.3, 8.32], [2.7, 7.28], [3.05, 6.64], [2.48, 6.76], [.25, 7.77], [-2.2, 8.21]], 3.45, C.yellow, 18, .1, -.4);
  for (const [x, y, radius] of [[16.08, 7.96, .68], [17.24, 7.2, .58]]) {
    ball('White cartoon eye', x, y, 3.11, radius, C.white).scale.z = .48;
    ball('Blue iris', x + .04, y - .04, 3.4, radius * .5, '#355bc2').scale.z = .42;
    ball('Black pupil', x + .06, y - .04, 3.51, radius * .26, '#172248').scale.z = .4;
    ball('Eye highlight', x - .045, y + .13, 3.57, radius * .11, '#ffffff');
  }

  // Grey castle behind the face. Its lancet opening is a real hole through the tower.
  const castle = bricks.at(20, .1, -2.15);
  castle.box(0, 0, 0, 4.65, 9.2, 3.6, C.stone);
  castle.box(0, 8.9, 0, 5.1, .58, 3.98, C.stoneLight);
  const archShape = outline([[-2.1, 9.48], [2.1, 9.48], [2.1, 12.65], [1.5, 13.55], [-1.5, 13.55], [-2.1, 12.65]]);
  const hole = new THREE.Path();
  hole.moveTo(-.88, 9.76); hole.lineTo(-.88, 11.25);
  hole.quadraticCurveTo(-.88, 12.05, 0, 12.55); hole.quadraticCurveTo(.88, 12.05, .88, 11.25);
  hole.lineTo(.88, 9.76); hole.closePath(); archShape.holes.push(hole);
  mesh('Castle tower with open arch', new THREE.ExtrudeGeometry(archShape, { depth: 2.9, bevelEnabled: false }), C.stone, 20, .1, -3.6);
  for (const x of [-2.13, 2.13]) castle.box(x, 11.65, 0, .82, 1.12, 3.4, C.stoneLight);
  castle.box(0, 13.52, 0, 4.22, .48, 3.6, C.stoneLight);
  castle.box(0, 14, 0, 2.33, .65, 2.4, '#d9654c');
  const roof = mesh('Blue castle spire', new THREE.ConeGeometry(1.8, 3, 4), C.blue, 20, 16.05, -2.15);
  roof.rotation.y = Math.PI / 4;
  for (let row = 0; row < 4; row++) {
    castle.box(row % 2 ? -.65 : .75, 5.4 + row * 1.45, 1.82, 1.25, .46, .12, row % 2 ? C.stoneLight : '#859aa6');
  }

  // A climbing green stem, angular leaves and the large red bloom beside the tower.
  pipe('Climbing plant stem', [V(22.6, 4.8, 1), V(21.5, 7.25, 1.55), V(19.35, 9.2, 1.8), V(19.5, 11.4, 1.6)], .25, '#49b82e');
  pipe('Flower stem', [V(19.5, 9.15, 1.8), V(18.3, 9.7, 1.72), V(17.1, 10.75, 1.72)], .22, '#3cb326');
  for (const [x, y, z, angle] of [[19.6, 10.8, 1.6, -.5], [20.2, 8.7, 1.95, -1], [21.5, 7.1, 1.8, .7], [23, 5.4, 1.2, -.7], [24.2, 5.7, 1.1, .7]]) {
    const leaf = relief('Pointed green leaf', [[0, 0], [-.2, .75], [.28, 1.57], [.9, 1.22], [.75, .45]], .22, '#67d62b', x, y, z);
    leaf.rotation.z = angle;
  }
  const flower = bricks.at(16.65, 10.33, 1.5, -.18);
  flower.box(0, 0, 0, 2.04, 1.5, 1.54, '#d71527');
  flower.box(0, 1.5, 0, 1.26, .48, 1.2, C.red);
  flower.box(-1.25, .33, .06, .65, .9, 1.12, C.red);
  flower.box(1.17, .42, .03, .65, .94, 1.06, '#b91926');
  flower.box(-.18, 1.98, 0, .57, .24, .6, '#ec4255');
  for (const x of [21.1, 22.4, 23.7]) {
    pipe('Planter sprout', [V(x, 4.65, .4), V(x + .3, 5.3, .5), V(x - .35, 5.95, .5)], .16, C.green);
  }
  // Small lime plant on the left pillar, also visible in the map crop.
  for (const [x, y, angle] of [[-15.52, 2.85, -.7], [-15.05, 3.15, .55], [-15.8, 3.5, -.15]]) {
    const leaf = relief('Left pillar greenery', [[0, 0], [-.36, .58], [0, 1.1], [.42, .48]], .17, '#8cd735', x, y, 2.98);
    leaf.rotation.z = angle;
  }

  // A continuous pale lintel connects the sculptures; the walking opening stays clear.
  bricks.box(-.2, 8.25, -.4, 32.7, 3.05, 1.15, '#ced5bc');
  bricks.box(-.2, 11.3, -.4, 32.7, .18, 1.24, '#e5e6c8');
  const font = new FontLoader().parse(entranceFont);
  const lettering = new TextGeometry('LEGOLAND', { font, size: 2.5, depth: .24, curveSegments: 6, bevelEnabled: true, bevelThickness: .025, bevelSize: .022, bevelSegments: 2 });
  lettering.computeBoundingBox();
  const bounds = lettering.boundingBox!, textWidth = bounds.max.x - bounds.min.x;
  const title = mesh('LEGOLAND raised black letters', lettering, '#111918', -7.7, 11.57, .46);
  title.scale.set(17.2 / textWidth, 1, 1);

  // The yellow sun arc wraps the wordmark and has the three detached rays in the map.
  const sunPoints = Array.from({ length: 57 }, (_, i) => {
    const angle = THREE.MathUtils.degToRad(56 + i / 56 * 164);
    return V(-6.53 + Math.cos(angle) * 3.58, 12.48 + Math.sin(angle) * 3.58, .52);
  });
  pipe('Yellow sun arc', sunPoints, .13, '#f8d946');
  for (const [ax, ay, bx, by] of [[-10.62, 14.67, -11.35, 15.16], [-10.7, 12.08, -11.84, 12.02], [-10.3, 9.85, -11.09, 9.33]]) {
    pipe('Sun ray', [V(ax, ay, .52), V(bx, by, .52)], .13, '#f8d946');
  }

  // Fixed facade printing stays attached to the gate when the camera orbits.
  const print = document.createElement('canvas'); print.width = 1800; print.height = 280;
  const texture = new THREE.CanvasTexture(print); texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 2.86), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }));
  plaque.name = 'Bilingual Shanghai Resort inscription'; plaque.position.set(1.05, 9.86, .196); group.add(plaque);
  function spacedText(ctx: CanvasRenderingContext2D, text: string, y: number, spacing: number) {
    const widths = [...text].map(letter => ctx.measureText(letter).width);
    let x = (print.width - widths.reduce((sum, width) => sum + width, 0) - (text.length - 1) * spacing) / 2;
    [...text].forEach((letter, i) => { ctx.fillText(letter, x, y); x += widths[i] + spacing; });
  }
  function drawPrint() {
    const ctx = print.getContext('2d')!;
    ctx.clearRect(0, 0, print.width, print.height); ctx.textBaseline = 'middle';
    ctx.fillStyle = '#bf302b'; ctx.font = '900 100px Arial, sans-serif';
    spacedText(ctx, 'SHANGHAI RESORT', 72, 19);
    ctx.fillStyle = '#1c2725'; ctx.font = '800 120px "Noto Sans SC", "PingFang SC", sans-serif';
    spacedText(ctx, '上海乐高乐园度假区', 207, 20);
    texture.needsUpdate = true;
  }
  drawPrint();
  // Keep the already-painted system-font lettering if the optional web font is unavailable.
  void document.fonts.load('800 120px "Noto Sans SC"').then(drawPrint, () => {});

  const logo = document.createElement('canvas'); logo.width = 256; logo.height = 256;
  const ctx = logo.getContext('2d')!;
  ctx.fillStyle = '#fff8dc'; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#df171e'; ctx.fillRect(9, 9, 238, 238);
  ctx.font = 'italic 900 71px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#141414'; ctx.lineWidth = 22; ctx.strokeText('LEGO', 128, 139, 207);
  ctx.strokeStyle = '#ffd629'; ctx.lineWidth = 14; ctx.strokeText('LEGO', 128, 139, 207);
  ctx.strokeStyle = '#171717'; ctx.lineWidth = 7; ctx.strokeText('LEGO', 128, 139, 207);
  ctx.fillStyle = '#ffffff'; ctx.fillText('LEGO', 128, 139, 207);
  const logoTexture = new THREE.CanvasTexture(logo); logoTexture.colorSpace = THREE.SRGBColorSpace;
  bricks.box(5.2, 13.94, .4, 2.62, 2.76, .36, C.white);
  const logoFace = new THREE.Mesh(new THREE.PlaneGeometry(2.57, 2.7), new THREE.MeshBasicMaterial({ map: logoTexture, toneMapped: false }));
  logoFace.name = 'Red LEGO logo above wordmark'; logoFace.position.set(5.2, 15.32, .595); group.add(logoFace);

  bricks.finish();
  return group;
}
