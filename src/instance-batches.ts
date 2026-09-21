import * as THREE from 'three';
import { getGeometryDetail, registerGeometryDetail } from './geometry-detail.ts';
import { finishWork } from './loading-work.ts';

/** Combine identical molds across buildings, keeping each animated assembly independent. */
export function batchInstances(root: THREE.Object3D) {
  return finishWork(prepareInstanceBatches(root));
}
export function* prepareInstanceBatches(root: THREE.Object3D): Generator<number, void> {
  root.updateMatrixWorld(true);
  const assemblies = new Map<THREE.Object3D, Map<string, THREE.InstancedMesh[]>>();
  function visit(object: THREE.Object3D, assembly = root) {
    if (!object.visible) return;
    if (object.userData.animated) assembly = object;
    if (object instanceof THREE.InstancedMesh && !object.userData.animated && !object.morphTexture && !object.children.length && !object.customDepthMaterial && !Array.isArray(object.material) && !object.material.transparent) {
      const detail = getGeometryDetail(object);
      const tier = assembly === root && detail ? Math.floor(Math.log2(detail.error) / 2) : 0;
      const key = `${object.geometry.uuid}:${object.material.uuid}:${tier}:${object.castShadow}:${object.receiveShadow}:${object.layers.mask}:${object.renderOrder}`;
      if (!assemblies.has(assembly)) assemblies.set(assembly, new Map());
      const buckets = assemblies.get(assembly)!;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key)!.push(object);
    }
    for (const child of object.children) visit(child, assembly);
  }
  visit(root);
  const instance = new THREE.Matrix4(), color = new THREE.Color();
  const total = [...assemblies.values()].reduce((sum, buckets) => sum + buckets.size, 0);
  let completed = 0;
  for (const [assembly, buckets] of assemblies) for (const sources of buckets.values()) {
    yield completed++ / total;
    if (sources.length < 2) continue;
    const first = sources[0];
    const batch = new THREE.InstancedMesh(first.geometry, first.material, sources.reduce((sum, mesh) => sum + mesh.count, 0));
    batch.name = first.name;
    batch.castShadow = first.castShadow; batch.receiveShadow = first.receiveShadow;
    batch.layers.mask = first.layers.mask; batch.renderOrder = first.renderOrder;
    let cursor = 0, maxError = 0;
    const detail = getGeometryDetail(first);
    for (const source of sources) {
      const relative = source.matrix.clone();
      for (let parent = source.parent; parent && parent !== assembly; parent = parent.parent) relative.premultiply(parent.matrix);
      maxError = Math.max(maxError, (getGeometryDetail(source)?.error ?? 0) * relative.getMaxScaleOnAxis());
      for (let i = 0; i < source.count; i++, cursor++) {
        source.getMatrixAt(i, instance); instance.premultiply(relative); batch.setMatrixAt(cursor, instance);
        if (source.instanceColor) source.getColorAt(i, color); else color.setRGB(1, 1, 1);
        batch.setColorAt(cursor, color);
        if (i % 512 === 511) yield completed / total;
      }
    }
    if (detail) registerGeometryDetail(batch, detail.reduced, maxError);
    batch.computeBoundingBox(); batch.computeBoundingSphere();
    assembly.add(batch);
    sources.forEach(source => { source.removeFromParent(); source.dispose(); });
  }
}
