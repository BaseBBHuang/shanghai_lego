import * as THREE from 'three';
import type { VisitorRoute } from './visitor-routes.ts';

/** start XYZ, heading, travel time, phase, then the sampled ground heights. */
export type PackedVisitorRoute = { key: string; route: number[] | null };
export function visitorRouteKey(matrix: THREE.Matrix4, seed: number) {
  return `${seed}:${matrix.elements.map(value => value.toFixed(6)).join(',')}`;
}
export function packVisitorRoute(key: string, route: VisitorRoute | null): PackedVisitorRoute {
  if (!route) return {key, route: null};
  const start = route.points[0];
  return {key, route: [start.x, start.y, start.z, route.yaw, route.travel, route.phase, ...route.points.map(p => p.y)]};
}
export function unpackVisitorRoute(record: PackedVisitorRoute, key: string): VisitorRoute | null {
  if (record.key !== key || !record.route) return null;
  const [x, y, z, yaw, travel, phase, ...heights] = record.route;
  if (heights.length < 2 || travel <= 0 || !record.route.every(Number.isFinite)) return null;
  const points = heights.map((height, i) => new THREE.Vector3(x + Math.sin(yaw) * i * .22, height, z + Math.cos(yaw) * i * .22));
  // Keep the anchor explicit in the file so malformed data cannot put feet at NaN.
  if (Math.abs(points[0].y - y) > .000001) return null;
  return {points, length: (points.length - 1) * .22, yaw, travel, phase};
}
