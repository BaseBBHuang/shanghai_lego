/** The gate, approach and Brick Street passage share one entrance axis. */
export const ENTRANCE_LAYOUT = {
  axisX: -19.5,
  gateZ: 48,
  streetFrontZ: 32,
  streetRearZ: 18,
  passageWidth: 11,
} as const;

export const THEATER_LAYOUT = { x: -43, z: -25, yaw: Math.PI * .76, scale: .9 } as const;

/** Used when planting the shared forecourt so the rotated auditorium stays clear. */
export function overlapsTheater(x: number, z: number, padding = 0) {
  const dx=x-THEATER_LAYOUT.x,dz=z-THEATER_LAYOUT.z,c=Math.cos(THEATER_LAYOUT.yaw),s=Math.sin(THEATER_LAYOUT.yaw);
  const lx=(c*dx-s*dz)/THEATER_LAYOUT.scale,lz=(s*dx+c*dz)/THEATER_LAYOUT.scale;
  return Math.abs(lx)<17+padding&&lz>-13-padding&&lz<17+padding;
}
