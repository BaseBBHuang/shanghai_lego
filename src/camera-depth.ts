import * as THREE from 'three';

/** Use the empty space before the model for depth precision, never clip the model. */
export function updateCameraDepth(camera: THREE.PerspectiveCamera, bounds: THREE.Box3) {
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * .5)) / camera.zoom;
  const cornerCosine = 1 / Math.sqrt(1 + tanHalfFov ** 2 * (1 + camera.aspect ** 2));
  // Even at a corner of the view, model depth is at least distance * cosine.
  // A 50% margin also keeps close approaches and control transitions conservative.
  const near = Math.max(.15, bounds.distanceToPoint(camera.position) * cornerCosine * .5);
  if (camera.near !== near) {
    camera.near = near;
    camera.updateProjectionMatrix();
  }
}
