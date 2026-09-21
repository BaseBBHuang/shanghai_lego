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
      if (detail) { if (!object.boundingSphere) object.computeBoundingSphere(); meshes.push({mesh: object, detail}); }
    }
  });
  const sphere = new THREE.Sphere(), forward = new THREE.Vector3(), offset = new THREE.Vector3();
  return {
    fullQuality() { for (const {mesh, detail} of meshes) mesh.geometry = detail.full; },
    update(camera: THREE.PerspectiveCamera, pixelHeight: number) {
      camera.getWorldDirection(forward);
      const focalLength = pixelHeight * camera.projectionMatrix.elements[5] * .5;
      for (const {mesh, detail} of meshes) {
        if (!mesh.visible) continue;
        sphere.copy(mesh.boundingSphere!).applyMatrix4(mesh.matrixWorld);
        const nearDepth = offset.copy(sphere.center).sub(camera.position).dot(forward) - sphere.radius;
        const error = nearDepth > 0 ? detail.error * mesh.matrixWorld.getMaxScaleOnAxis() * focalLength / nearDepth : Infinity;
        // Hysteresis avoids toggling repeatedly during slow camera motion.
        if (error > .1) mesh.geometry = detail.full;
        else if (error < .07) mesh.geometry = detail.reduced;
      }
    },
  };
}
