import * as THREE from 'three';
import { copyGeometryDetail } from './geometry-detail.ts';
import { finishWork } from './loading-work.ts';

/** Mark every object whose local transform, visibility or instance data is animated. */
export function markAnimated(...objects: THREE.Object3D[]) {
  for (const object of objects) object.userData.animated = true;
}

/** Keep all original instances, but give distant regions independent culling bounds. */
export function partitionStaticInstances(root: THREE.Object3D, cellSize = 32) {
  return finishWork(prepareStaticPartitions(root, cellSize));
}
export function* prepareStaticPartitions(root: THREE.Object3D, cellSize = 32) {
  root.updateMatrixWorld(true);
  const batches: { source: THREE.InstancedMesh; chunks: THREE.InstancedMesh[]; bounds: THREE.Box3; visible: boolean }[] = [];
  const candidates: THREE.InstancedMesh[] = [];
  function visit(object: THREE.Object3D, moving = false) {
    moving ||= object.userData.animated === true;
    if (object instanceof THREE.InstancedMesh && !moving && object.count >= 512 && !object.morphTexture && !object.customDepthMaterial && !object.children.length) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (materials.every(material => !material.transparent)) candidates.push(object);
    }
    for (const child of object.children) visit(child, moving);
  }
  visit(root);
  const matrix = new THREE.Matrix4(), color = new THREE.Color();
  let completed = 0;
  for (const source of candidates) {
    yield completed++ / candidates.length;
    source.computeBoundingBox();
    const size = source.boundingBox!.getSize(new THREE.Vector3());
    if (Math.max(size.x, size.z) < cellSize * 2) continue;
    const cells = new Map<string, number[]>();
    for (let i = 0; i < source.count; i++) {
      source.getMatrixAt(i, matrix);
      const key = `${Math.floor(matrix.elements[12] / cellSize)}:${Math.floor(matrix.elements[14] / cellSize)}`;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key)!.push(i);
      if (i % 512 === 511) yield completed / candidates.length;
    }
    if (cells.size < 2) continue;
    // Full-map and cell views refer to the same CPU instance storage. The old
    // representation retained a second Matrix4/color array for every brick.
    const matrices = new Float32Array(source.count * 16);
    const colors = source.instanceColor ? new Float32Array(source.count * 3) : null;
    let cursor = 0;
    for (const indices of cells.values()) for (const index of indices) {
      source.getMatrixAt(index, matrix); matrix.toArray(matrices, cursor * 16);
      if (colors) { source.getColorAt(index, color); color.toArray(colors, cursor * 3); }
      cursor++;
    }
    source.instanceMatrix = new THREE.InstancedBufferAttribute(matrices, 16);
    if (colors) source.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
    const chunks: THREE.InstancedMesh[] = [];
    let offset = 0;
    for (const indices of cells.values()) {
      const chunk = new THREE.InstancedMesh(source.geometry, source.material, indices.length);
      copyGeometryDetail(source, chunk);
      chunk.name = source.name;
      chunk.position.copy(source.position); chunk.quaternion.copy(source.quaternion); chunk.scale.copy(source.scale);
      chunk.matrix.copy(source.matrix); chunk.matrixAutoUpdate = source.matrixAutoUpdate;
      chunk.castShadow = source.castShadow; chunk.receiveShadow = source.receiveShadow;
      chunk.visible = false; chunk.layers.mask = source.layers.mask; chunk.renderOrder = source.renderOrder;
      chunk.userData.renderManaged = true;
      chunk.instanceMatrix = new THREE.InstancedBufferAttribute(matrices.subarray(offset * 16, (offset + indices.length) * 16), 16);
      if (colors) chunk.instanceColor = new THREE.InstancedBufferAttribute(colors.subarray(offset * 3, (offset + indices.length) * 3), 3);
      offset += indices.length;
      // Bounds include the whole geometry of every instance, even across cell edges.
      chunk.computeBoundingBox(); chunk.computeBoundingSphere();
      source.parent!.add(chunk);
      chunks.push(chunk);
      yield completed / candidates.length;
    }
    source.userData.renderManaged = true;
    batches.push({source, chunks, bounds: source.boundingBox!.clone().applyMatrix4(source.matrixWorld), visible: source.visible});
  }
  const frustum = new THREE.Frustum(), projection = new THREE.Matrix4(), corner = new THREE.Vector3();
  return {
    update(camera: THREE.Camera) {
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const {source, chunks, bounds, visible} of batches) {
        // Full visibility uses the original single draw. Partial visibility uses
        // exactly the same instances in cells, with normal Three.js culling.
        const complete = frustum.planes.every(plane => {
          corner.set(plane.normal.x >= 0 ? bounds.min.x : bounds.max.x,
            plane.normal.y >= 0 ? bounds.min.y : bounds.max.y,
            plane.normal.z >= 0 ? bounds.min.z : bounds.max.z);
          return plane.distanceToPoint(corner) >= 0;
        });
        source.visible = visible && complete;
        for (const chunk of chunks) chunk.visible = visible && !complete;
      }
    },
  };
}

/** Static descendants still inherit the world transform of any animated ancestor. */
export function freezeStaticTransforms(root: THREE.Object3D) {
  root.traverse(object => {
    object.updateMatrix();
    object.matrixAutoUpdate = object.userData.animated === true;
  });
  root.updateMatrixWorld(true);
}
