import * as THREE from 'three';
import { VISITOR_SCALE } from './visitor-geometry.ts';

export type VisitorSurface = { visitorHeightAt(x: number, z: number, feet: number): number | null };
export type VisitorRoute = { points: THREE.Vector3[]; length: number; yaw: number; travel: number; phase: number };
const STEP = .22, TURN = 1.4;

/** Validate routes once at load time; animation never performs navigation queries. */
export function planVisitorRoute(origin: THREE.Vector3, yaw: number, seed: number, surface: VisitorSurface): VisitorRoute | null {
  function support(x: number, z: number, feet: number) {
    const y = surface.visitorHeightAt(x, z, feet);
    if (y === null || Math.abs(y - feet) > .3) return null;
    // The visible body is wider than the player's navigation probe.
    for (const [dx, dz] of [[-.32,0],[.32,0],[0,-.32],[0,.32]]) {
      const edge = surface.visitorHeightAt(x + dx, z + dz, y);
      if (edge === null || Math.abs(edge - y) > .18) return null;
    }
    return y;
  }
  let start: THREE.Vector3 | null = null;
  // A few legacy placements sit on the lawn or inside a planter. Move those
  // visitors to the nearest clear paving, never to the top of a building.
  for (const radius of [0, .65, 1.3, 2, 2.8]) {
    for (let i = 0; i < (radius ? 12 : 1); i++) {
      const angle = yaw + i * Math.PI / 6, x = origin.x + Math.sin(angle) * radius, z = origin.z + Math.cos(angle) * radius;
      const y = support(x, z, origin.y);
      if (y !== null) { start = new THREE.Vector3(x, y, z); break; }
    }
    if (start) break;
  }
  if (!start) return null;
  let best: THREE.Vector3[] = [start], heading = yaw;
  for (const turn of [0, Math.PI / 4, -Math.PI / 4, Math.PI / 2, -Math.PI / 2, Math.PI, Math.PI * .75, -Math.PI * .75]) {
    const a = yaw + turn, points = [start], limit = 4 + seed % 5 * .65;
    for (let d = STEP; d <= limit; d += STEP) {
      const x = start.x + Math.sin(a) * d, z = start.z + Math.cos(a) * d;
      const y = support(x, z, points[points.length - 1].y);
      if (y === null) break;
      points.push(new THREE.Vector3(x, y, z));
    }
    if (points.length > best.length) { best = points; heading = a; }
    if (points.length * STEP >= limit) break;
  }
  if (best.length < 7) return null;
  const length = (best.length - 1) * STEP;
  return {points: best, length, yaw: heading, travel: length / (.6 + seed % 7 * .035), phase: seed * 1.731};
}

export type VisitorPose = { position: THREE.Vector3; yaw: number; swing: number };
export function sampleVisitorRoute(route: VisitorRoute, seconds: number, pose: VisitorPose) {
  const duration = route.travel + TURN, cycle = duration * 2;
  const t = ((seconds + route.phase) % cycle + cycle) % cycle;
  const back = t >= duration, local = t % duration, progress = Math.min(1, local / route.travel);
  // Ease the last step before looking around and turning back.
  const eased = (1 - Math.cos(progress * Math.PI)) / 2, u = back ? 1 - eased : eased;
  const point = u * (route.points.length - 1), index = Math.min(route.points.length - 2, Math.floor(point));
  pose.position.copy(route.points[index]).lerp(route.points[index + 1], point - index);
  const turn = THREE.MathUtils.smoothstep((local - route.travel) / TURN, .15, .85);
  pose.yaw = route.yaw + (back ? Math.PI : 0) + turn * Math.PI;
  const strength = THREE.MathUtils.smoothstep(Math.sin(progress * Math.PI), 0, .4);
  pose.swing = Math.sin(u * route.length * 9 + route.phase) * .46 * strength;
  const a = Math.abs(pose.swing);
  pose.position.y += Math.max(0, .93 * Math.sin(a) - 1.4 * (1 - Math.cos(a))) * VISITOR_SCALE;
}
