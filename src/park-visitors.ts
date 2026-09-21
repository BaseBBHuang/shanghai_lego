import * as THREE from 'three';
import { getVisitors, type VisitorPlacement } from './bricks.ts';
import { registerGeometryDetail } from './geometry-detail.ts';
import { markAnimated } from './scene-performance.ts';
import { createVisitorGeometry, createVisitorMaterials, VISITOR_SCALE, VISITOR_HEIGHT } from './visitor-geometry.ts';
import { planVisitorRoute, sampleVisitorRoute, type VisitorRoute, type VisitorSurface } from './visitor-routes.ts';
import { packVisitorRoute, unpackVisitorRoute, visitorRouteKey, type PackedVisitorRoute } from './visitor-route-cache.ts';

type Visitor = { placement: VisitorPlacement; parent: THREE.Object3D; route: VisitorRoute | null; walking: boolean; moving: boolean; seated: boolean; world: THREE.Matrix4; position: THREE.Vector3 };
type Batch = { mesh: THREE.InstancedMesh; visitors: Visitor[]; attached: boolean; bodyBounds: THREE.Box3 };
const anchorPosition = new THREE.Vector3(), anchorRotation = new THREE.Quaternion(), anchorScale = new THREE.Vector3();
const MAX_WALKING_VISITORS = 100;

/** Spread the fixed animation budget across the park, deterministically. */
function selectWalkers(visitors: Visitor[]) {
  const candidates = visitors.filter(v => v.route), walkers: Visitor[] = [];
  const distances = new Float64Array(candidates.length).fill(Infinity);
  let next = 0;
  while (walkers.length < Math.min(MAX_WALKING_VISITORS, candidates.length)) {
    const chosen = candidates[next], origin = chosen.route!.points[0];
    chosen.walking = true; walkers.push(chosen);
    let farthest = -1;
    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i];
      if (candidate.walking) continue;
      const p = candidate.route!.points[0];
      distances[i] = Math.min(distances[i], (p.x - origin.x) ** 2 + (p.z - origin.z) ** 2);
      if (distances[i] > farthest) { farthest = distances[i]; next = i; }
    }
  }
  return walkers;
}

/** Normalize both body proportions and world scale, including nonuniform districts. */
export function visitorWorldMatrix(anchor: THREE.Matrix4, target: THREE.Matrix4) {
  anchor.decompose(anchorPosition, anchorRotation, anchorScale);
  return target.compose(anchorPosition, anchorRotation.normalize(), anchorScale.setScalar(VISITOR_SCALE));
}

export async function createParkVisitors(root: THREE.Group, surface: VisitorSurface, progress = async (_fraction: number) => {}, cachedRoutes?: readonly PackedVisitorRoute[]) {
  root.updateMatrixWorld(true);
  const visitors: Visitor[] = [];
  root.traverse(parent => {
    let moving = false;
    for (let object: THREE.Object3D | null = parent; object; object = object.parent) moving ||= !!object.userData.animated;
    for (const placement of getVisitors(parent)) visitors.push({placement, parent, route: null, walking: false, moving,
      seated: placement.mode === 'seated' || moving,
      world: new THREE.Matrix4().multiplyMatrices(parent.matrixWorld, placement.matrix), position: new THREE.Vector3()});
  });
  const start = new THREE.Vector3(), forward = new THREE.Vector3(0, 0, 1);
  let sliceStart = performance.now();
  for (let i = 0; i < visitors.length; i++) {
    const v = visitors[i];
    if (!v.seated && v.placement.mode === 'walk') {
      start.setFromMatrixPosition(v.world); forward.set(0, 0, 1).transformDirection(v.world);
      const key = visitorRouteKey(v.world, i);
      // Production uses routes checked against this model at build time. Never
      // fall back to expensive whole-park route searches on a phone.
      v.route = cachedRoutes ? (cachedRoutes[i] ? unpackVisitorRoute(cachedRoutes[i], key) : null)
        : planVisitorRoute(start, Math.atan2(forward.x, forward.z), i, surface);
    }
    if (performance.now() - sliceStart >= 8) { await progress((i + 1) / visitors.length * .5); sliceStart = performance.now(); }
  }
  const walkers = selectWalkers(visitors), rows = new Map<VisitorRoute, number>();
  const width = THREE.MathUtils.ceilPowerOfTwo(Math.max(2, ...walkers.map(v => v.route!.points.length)));
  const heights = new Float32Array(width * Math.max(1, walkers.length));
  walkers.forEach((v, row) => {
    const route = v.route!; rows.set(route, row);
    route.points.forEach((p, i) => { heights[row * width + i] = (p.y - route.points[0].y) / VISITOR_SCALE; });
  });
  const heightTexture = new THREE.DataTexture(heights, width, Math.max(1, walkers.length), THREE.RedFormat, THREE.FloatType);
  heightTexture.needsUpdate = true;
  const standing = createVisitorGeometry(), seated = createVisitorGeometry(true), materials = createVisitorMaterials(heightTexture);
  const batches: Batch[] = [], groups = new Map<string, Visitor[]>();
  for (const v of visitors) {
    start.setFromMatrixPosition(v.world);
    // Independent small shadow bounds, instead of a single park-wide caster.
    const key = v.walking ? `path:${Math.floor(start.x / 24)}:${Math.floor(start.z / 24)}` : `attached:${v.parent.id}:${v.seated}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(v);
  }
  let completed = 0;
  for (const [key, group] of groups) {
    const attached = key.startsWith('attached'), source = group[0].seated ? seated : standing;
    const paths = new THREE.InstancedBufferAttribute(new Float32Array(group.length * 4), 4);
    const distances = new THREE.InstancedBufferAttribute(new Float32Array(group.length), 1);
    group.forEach((v, i) => {
      if (!v.walking || !v.route) return;
      paths.setXYZW(i, rows.get(v.route)!, v.route.points.length - 1, v.route.travel, v.route.phase);
      distances.setX(i, v.route.length);
    });
    function geometry(original: THREE.BufferGeometry) {
      const geometry = new THREE.BufferGeometry();
      for (const [name, attribute] of Object.entries(original.attributes)) geometry.setAttribute(name, attribute);
      geometry.setIndex(original.index); geometry.setAttribute('visitorPath', paths); geometry.setAttribute('visitorDistance', distances);
      return geometry;
    }
    const mesh = new THREE.InstancedMesh(geometry(source.geometry), materials.material, group.length);
    mesh.geometry.computeBoundingBox();
    mesh.name = `Park visitors ${key}`;
    mesh.userData.visitorCount = group.length;
    mesh.userData.visitorMode = attached ? (group[0].seated ? 'seated' : 'idle') : 'walking';
    mesh.customDepthMaterial = materials.depth;
    mesh.castShadow = mesh.receiveShadow = true;
    if (attached) mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (!attached || group[0].moving) markAnimated(mesh);
    group.forEach((v, i) => mesh.setColorAt(i, new THREE.Color(v.placement.shirt)));
    registerGeometryDetail(mesh, geometry(source.detail), .04 * VISITOR_SCALE);
    // Static spectators remain in their original theatre; riders inherit their
    // boat/car/seat and are never sent onto a pedestrian route.
    (attached ? group[0].parent : root).add(mesh);
    batches.push({mesh, visitors: group, attached, bodyBounds: mesh.geometry.boundingBox!});
    if (performance.now() - sliceStart >= 8) { await progress(.5 + ++completed / groups.size * .5); sliceStart = performance.now(); }
    else completed++;
  }
  const world = new THREE.Matrix4(), inverse = new THREE.Matrix4(), instance = new THREE.Matrix4();
  const rotation = new THREE.Quaternion(), scale = new THREE.Vector3(VISITOR_SCALE, VISITOR_SCALE, VISITOR_SCALE);
  const up = new THREE.Vector3(0, 1, 0), pose = {position: new THREE.Vector3(), yaw: 0, swing: 0};
  const box = new THREE.Box3(), part = new THREE.Box3();
  let initialized = false, walking = true;
  function update(time: number) {
    if (walking) materials.time.value = time / 1000;
    for (const batch of batches) {
      const {mesh, visitors: group, attached} = batch;
      if (initialized && (attached ? !group[0].moving : !walking)) continue;
      const parent = mesh.parent!;
      if (attached) parent.updateWorldMatrix(true, false);
      inverse.copy(parent.matrixWorld).invert();
      box.makeEmpty();
      for (let i = 0; i < group.length; i++) {
        const v = group[i];
        if (v.walking && v.route) {
          sampleVisitorRoute(v.route, materials.time.value, pose);
          v.position.copy(pose.position);
          if (!initialized) {
            world.compose(v.route.points[0], rotation.setFromAxisAngle(up, v.route.yaw), scale.setScalar(VISITOR_SCALE));
            mesh.setMatrixAt(i, instance.multiplyMatrices(inverse, world));
          }
          // Only bounds need a CPU pose; route data and instance buffers stay on
          // the GPU for the entire session. Both shader passes share one clock.
          part.min.set(pose.position.x-.8,pose.position.y-.1,pose.position.z-.8);
          part.max.set(pose.position.x+.8,pose.position.y+VISITOR_HEIGHT+.25,pose.position.z+.8);
          box.union(part.applyMatrix4(inverse));
        } else {
          if (v.route) {
            // Retired walkers stand on their validated paving, including any
            // correction from an old placement inside a planter or building.
            world.compose(v.route.points[0], rotation.setFromAxisAngle(up, v.route.yaw), scale.setScalar(VISITOR_SCALE));
          } else {
            world.multiplyMatrices(v.parent.matrixWorld, v.placement.matrix);
            visitorWorldMatrix(world, world);
          }
          instance.multiplyMatrices(inverse, world); mesh.setMatrixAt(i, instance);
          box.union(part.copy(batch.bodyBounds).applyMatrix4(instance));
        }
      }
      mesh.boundingBox = (mesh.boundingBox ?? new THREE.Box3()).copy(box);
      mesh.boundingSphere = box.getBoundingSphere(mesh.boundingSphere ?? new THREE.Sphere());
      if (!initialized || attached) mesh.instanceMatrix.needsUpdate = true;
    }
    initialized = true;
  }
  update(0);
  await progress(1);
  return {
    update,
    // Also useful for comparing the same scene with and without walking overhead.
    setWalking(enabled: boolean) { walking = enabled; },
    forEachWalker(visit: (position: THREE.Vector3) => void) { for (const v of walkers) visit(v.position); },
    exportRoutes() { return visitors.map((v, i) => packVisitorRoute(visitorRouteKey(v.world, i), v.route)); },
    stats: { total: visitors.length, walking: walkers.length,
      seated: visitors.filter(v => v.seated).length, batches: batches.length },
  };
}
