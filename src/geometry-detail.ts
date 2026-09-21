import * as THREE from 'three';

type Detail = { full: THREE.BufferGeometry; reduced: THREE.BufferGeometry; error: number };
const details = new WeakMap<THREE.InstancedMesh, Detail>();

export function getGeometryDetail(mesh: THREE.InstancedMesh) { return details.get(mesh); }

export function registerGeometryDetail(mesh: THREE.InstancedMesh, reduced: THREE.BufferGeometry, localError: number) {
  details.set(mesh, {full: mesh.geometry, reduced, error: localError});
}

export function copyGeometryDetail(source: THREE.InstancedMesh, target: THREE.InstancedMesh) {
  const detail = details.get(source);
  if (detail) details.set(target, detail);
}

/** Keep full near detail; bound any distant silhouette change below 0.1 device pixel. */
export function createGeometryDetail(root: THREE.Object3D) {
  const meshes: {mesh: THREE.InstancedMesh; detail: Detail}[] = [];
  root.traverse(object => {
    if (object instanceof THREE.InstancedMesh) {
      const detail = details.get(object);
      if (detail) {
        if (!object.boundingSphere) object.computeBoundingSphere();
        if (!object.boundingBox) object.computeBoundingBox();
        meshes.push({mesh: object, detail});
      }
    }
  });
  const forward = new THREE.Vector3(), corner = new THREE.Vector3();
  return {
    fullQuality() { for (const {mesh, detail} of meshes) mesh.geometry = detail.full; },
    update(camera: THREE.PerspectiveCamera, pixelHeight: number) {
      camera.getWorldDirection(forward);
      const focalLength = pixelHeight * camera.projectionMatrix.elements[5] * .5;
      for (const {mesh, detail} of meshes) {
        if (!mesh.visible) continue;
        // A whole-park sphere extends far in front of a flat landscape. Use the
        // nearest corner of its transformed box for the same conservative pixel
        // error bound, without forcing every distant stud to use full geometry.
        const b = mesh.boundingBox!, e = mesh.matrixWorld.elements;
        corner.set(
          forward.x*e[0]+forward.y*e[1]+forward.z*e[2] >= 0 ? b.min.x : b.max.x,
          forward.x*e[4]+forward.y*e[5]+forward.z*e[6] >= 0 ? b.min.y : b.max.y,
          forward.x*e[8]+forward.y*e[9]+forward.z*e[10] >= 0 ? b.min.z : b.max.z,
        ).applyMatrix4(mesh.matrixWorld).sub(camera.position);
        const nearDepth = corner.dot(forward);
        const error = nearDepth > 0 ? detail.error * mesh.matrixWorld.getMaxScaleOnAxis() * focalLength / nearDepth : Infinity;
        // Hysteresis avoids toggling repeatedly during slow camera motion.
        if (error > .1) mesh.geometry = detail.full;
        else if (error < .07) mesh.geometry = detail.reduced;
      }
    },
  };
}
