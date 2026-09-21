import * as THREE from 'three';

type CameraSurface = { cameraDistance(from: THREE.Vector3, to: THREE.Vector3): number };

/** Preserve framing under canopies by lowering the boom before shortening it. */
export function createCharacterCamera(camera: THREE.PerspectiveCamera, surface: CameraSurface) {
  const offset = new THREE.Vector3(), horizontal = new THREE.Vector3();
  const endpoint = new THREE.Vector3(), ahead = new THREE.Vector3(), aheadTarget = new THREE.Vector3();
  let elevation = NaN, distance = NaN, clearTime = 0;
  return {
    reset() { elevation = distance = NaN; clearTime = 0; },
    update(desired: THREE.Camera, target: THREE.Vector3, movement: THREE.Vector3, delta: number) {
      const dt = Math.min(Math.max(delta, 0), .05);
      offset.copy(desired.position).sub(target);
      const radius = offset.length();
      if (radius < .001) return;
      const requestedElevation = Math.atan2(offset.y, Math.hypot(offset.x, offset.z));
      horizontal.copy(offset).setY(0).normalize();
      if (horizontal.lengthSq() < .001) horizontal.set(0, 0, 1);
      // Look a short distance ahead so a roof edge does not trigger a sudden
      // correction only after the camera has already entered it.
      ahead.copy(movement).setY(0).multiplyScalar(dt > 0 ? .4 / dt : 0).clampLength(0, 4.6);
      aheadTarget.copy(target).add(ahead);
      let probedAngle = NaN, probedCurrent = 0, probedAhead = 0;
      function endpointAt(angle: number) {
        return endpoint.copy(target).addScaledVector(horizontal, Math.cos(angle) * radius)
          .addScaledVector(THREE.Object3D.DEFAULT_UP, Math.sin(angle) * radius);
      }
      function clearance(angle: number, predict = true) {
        if (angle !== probedAngle) {
          endpointAt(angle); probedAngle = angle;
          probedCurrent = surface.cameraDistance(target, endpoint);
          probedAhead = ahead.lengthSq() > .0001
            ? Math.min(probedCurrent, surface.cameraDistance(aheadTarget, endpoint.add(ahead))) : probedCurrent;
        }
        return predict ? probedAhead : probedCurrent;
      }
      let wantedElevation = requestedElevation, available = clearance(requestedElevation);
      const blocked = available < radius - .001;
      if (blocked) {
        // At most six extra local probes; keep the player's chosen yaw and FOV.
        const lowest = Math.min(requestedElevation, .08);
        for (let i = 1; i <= 6; i++) {
          const angle = THREE.MathUtils.lerp(requestedElevation, lowest, i / 6), free = clearance(angle);
          if (free > available + .001) { available = free; wantedElevation = angle; }
          if (free >= radius - .001) break;
        }
        clearTime = 0;
      } else clearTime += dt;

      if (!Number.isFinite(elevation)) elevation = wantedElevation;
      else if (wantedElevation < elevation || clearTime >= .6) {
        elevation = THREE.MathUtils.lerp(elevation, wantedElevation, 1 - Math.exp(-(wantedElevation < elevation ? 12 : 3) * dt));
        if (Math.abs(elevation - wantedElevation) < .0001) elevation = wantedElevation;
      }
      let safe = clearance(elevation, false);
      // A user can orbit straight into an obstacle in one input event. Prefer a
      // safe lower angle over a sudden close-up when anticipation is impossible.
      if (safe < radius - .001 && available >= radius - .001) {
        elevation = wantedElevation; safe = clearance(elevation, false);
      }
      const wantedDistance = available >= radius - .001 ? radius : clearance(elevation);
      if (!Number.isFinite(distance)) distance = wantedDistance;
      else distance = THREE.MathUtils.lerp(distance, wantedDistance, 1 - Math.exp(-(wantedDistance < distance ? 10 : 3) * dt));
      // Solid walls in narrow passages still constrain the camera. Anticipation
      // and damping handle that fallback without letting it pass through walls.
      distance = Math.min(distance, safe, radius);
      camera.position.copy(target).addScaledVector(horizontal, Math.cos(elevation) * distance)
        .addScaledVector(THREE.Object3D.DEFAULT_UP, Math.sin(elevation) * distance);
      camera.lookAt(target);
    },
  };
}
