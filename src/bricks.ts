import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { compactGeometry } from './geometry-optimization.ts';
import { registerGeometryDetail } from './geometry-detail.ts';

export const PITCH = 2;
export const COURSE = 2.4;
export const palette = {
  red: '#db221e', yellow: '#ffd500', blue: '#0063bd', azure: '#00a2d9',
  green: '#24963d', lime: '#83bc24', forest: '#16713c', white: '#f4f4ec',
  black: '#202b33', gray: '#a8b3ba', stone: '#cbd1d3', purple: '#7045ad',
  pink: '#ec75b7', orange: '#f88713', sand: '#eacb8b', brown: '#75452d',
  water: '#12b8df', navy: '#164e8f', glass: '#41bdd7',
};

const sourceShapes = {
  box: new RoundedBoxGeometry(1, 1, 1, 2, .022),
  // Rounded lips catch a small specular highlight, like moulded ABS studs.
  stud: new THREE.LatheGeometry([
    new THREE.Vector2(0, 0), new THREE.Vector2(.56, 0),
    new THREE.Vector2(.60, .045), new THREE.Vector2(.60, .30),
    new THREE.Vector2(.57, .36), new THREE.Vector2(0, .36),
  ], 16),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 20),
};
const shapes = {
  box: compactGeometry(sourceShapes.box),
  stud: compactGeometry(sourceShapes.stud),
  cylinder: compactGeometry(sourceShapes.cylinder),
};
Object.values(sourceShapes).forEach(geometry => geometry.dispose());
const detailShapes = {
  box: compactGeometry(new RoundedBoxGeometry(1, 1, 1, 1, .022)),
  stud: compactGeometry(new THREE.LatheGeometry([
    new THREE.Vector2(0, 0), new THREE.Vector2(.56, 0), new THREE.Vector2(.60, .045),
    new THREE.Vector2(.60, .30), new THREE.Vector2(.57, .36), new THREE.Vector2(0, .36),
  ], 8)),
  cylinder: compactGeometry(new THREE.CylinderGeometry(1, 1, 1, 10)),
};
// Conservative maximum chord errors relative to the original curved surfaces.
const shapeErrors = {box: .003, stud: .6 * (1 - Math.cos(Math.PI / 8)), cylinder: 1 - Math.cos(Math.PI / 10)};
type Shape = keyof typeof shapes;
type Bucket = { shape: Shape; colors: string[]; matrices: THREE.Matrix4[]; maxScale: number };
type Batch = { buckets: Map<string, Bucket> };
export type VisitorPlacement = { matrix: THREE.Matrix4; shirt: string; mode: 'walk' | 'seated' | 'idle' };
const visitors = new WeakMap<THREE.Object3D, VisitorPlacement[]>();
export const getVisitors = (root: THREE.Object3D) => visitors.get(root) ?? [];
const plastic = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .28, metalness: 0, clearcoat: .32, clearcoatRoughness: .23, envMapIntensity: .6 });
const colors = new Map<string, THREE.Color>();
const up = new THREE.Vector3(0, 1, 0);

/** One batch per moving assembly; static parts share geometry and draw calls. */
export class Bricks {
  public readonly root: THREE.Group;
  private readonly batch: Batch;
  private readonly transform: THREE.Matrix4;
  constructor(root: THREE.Group, batch?: Batch, transform = new THREE.Matrix4()) {
    this.root = root;
    this.batch = batch ?? { buckets: new Map() };
    this.transform = transform;
  }

  at(x: number, y: number, z: number, yaw = 0, scale = 1) {
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, yaw),
      new THREE.Vector3(scale, scale, scale),
    );
    return new Bricks(this.root, this.batch, this.transform.clone().multiply(local));
  }

  /** Resolve visitor size after district transforms are known, independently of scenery scale. */
  visitor(x: number, y: number, z: number, shirt: string, yaw = 0, mode: VisitorPlacement['mode'] = 'walk') {
    if (!visitors.has(this.root)) visitors.set(this.root, []);
    visitors.get(this.root)!.push({ matrix: this.at(x, y, z, yaw).transform, shirt, mode });
  }

  private add(shape: Shape, color: string, position: THREE.Vector3, scale: THREE.Vector3, rotation = new THREE.Quaternion()) {
    const matrix = this.transform.clone().multiply(new THREE.Matrix4().compose(position, rotation, scale));
    const maxScale = matrix.getMaxScaleOnAxis();
    // One large wall should not force all its tiny bricks to use the same detail.
    const key = `${shape}:${Math.floor(Math.log2(maxScale) / 2)}`;
    let bucket = this.batch.buckets.get(key);
    if (!bucket) {
      bucket = { shape, colors: [], matrices: [], maxScale: 0 };
      this.batch.buckets.set(key, bucket);
    }
    bucket.matrices.push(matrix);
    bucket.colors.push(color);
    bucket.maxScale = Math.max(bucket.maxScale, maxScale);
  }

  box(x: number, y: number, z: number, width: number, height: number, depth: number, color: string) {
    this.add('box', color, new THREE.Vector3(x, y + height / 2, z), new THREE.Vector3(width, height, depth));
  }

  cylinder(x: number, y: number, z: number, radius: number, height: number, color: string) {
    this.add('cylinder', color, new THREE.Vector3(x, y + height / 2, z), new THREE.Vector3(radius, height, radius));
  }

  stud(x: number, y: number, z: number, color: string) {
    this.add('stud', color, new THREE.Vector3(x, y, z), new THREE.Vector3(1, 1, 1));
  }

  brick(x: number, y: number, z: number, nx: number, nz: number, color: string, height = COURSE, studs = true) {
    this.box(x, y + .035, z, nx * PITCH - .08, height - .07, nz * PITCH - .08, color);
    if (studs) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      this.stud(x + (i - (nx - 1) / 2) * PITCH, y + height - .035, z + (j - (nz - 1) / 2) * PITCH, color);
    }
  }

  beam(from: THREE.Vector3, to: THREE.Vector3, width: number, depth: number, color: string) {
    const direction = to.clone().sub(from);
    this.add('box', color, from.clone().add(to).multiplyScalar(.5), new THREE.Vector3(width, direction.length(), depth), new THREE.Quaternion().setFromUnitVectors(up, direction.normalize()));
  }

  /** Alternating 2/4-stud courses leave actual gaps between individual bricks. */
  wall(x: number, y: number, z: number, cells: number, rows: number, colors: string[], yaw = 0) {
    const b = this.at(x, y, z, yaw);
    for (let row = 0; row < rows; row++) {
      let cursor = 0;
      while (cursor < cells) {
        const count = Math.min(cells - cursor, row % 2 && cursor === 0 ? 2 : 4);
        b.brick((cursor + count / 2 - cells / 2) * PITCH, row * COURSE, 0, count, 1,
          colors[row % colors.length], COURSE, row === rows - 1);
        cursor += count;
      }
    }
  }

  building(nx: number, nz: number, rows: number, colors: string[]) {
    this.wall(0, 0, -(nz - 1), nx, rows, colors);
    this.wall(0, 0, nz - 1, nx, rows, colors);
    this.wall(-(nx - 1), 0, 0, nz - 2, rows, colors, Math.PI / 2);
    this.wall(nx - 1, 0, 0, nz - 2, rows, colors, Math.PI / 2);
  }

  roof(nx: number, nz: number, bottom: number, color: string) {
    for (let tier = 0; tier < Math.ceil(Math.min(nx, nz) / 2); tier++) {
      const width = nx - tier * 2, depth = nz - tier * 2;
      for (let z = 0; z < depth; z++) for (let x = 0; x < width; x += 2) {
        const count = Math.min(2, width - x);
        this.brick((x + count / 2 - width / 2) * PITCH, bottom + tier * .8, (z - (depth - 1) / 2) * PITCH, count, 1, color, .8);
      }
    }
  }

  finish() {
    for (const { shape, colors: instanceColors, matrices, maxScale } of this.batch.buckets.values()) {
      const mesh = new THREE.InstancedMesh(shapes[shape], plastic, matrices.length);
      registerGeometryDetail(mesh, detailShapes[shape], shapeErrors[shape] * maxScale);
      matrices.forEach((matrix, index) => {
        const color = instanceColors[index];
        if (!colors.has(color)) colors.set(color, new THREE.Color(color));
        mesh.setMatrixAt(index, matrix);
        mesh.setColorAt(index, colors.get(color)!);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `lego-${shape}`;
      this.root.add(mesh);
    }
    // Builders are retained by ride/landscape closures. Instance buffers now own
    // the data, so retaining all original Matrix4s would duplicate it indefinitely.
    this.batch.buckets.clear();
  }
}
