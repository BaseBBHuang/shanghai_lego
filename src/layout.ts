/** The gate, approach and Brick Street passage share one entrance axis. */
export const ENTRANCE_LAYOUT = {
  axisX: -19.5,
  gateZ: 48,
  streetFrontZ: 32,
  streetRearZ: 18,
  passageWidth: 11,
} as const;

export const THEATER_LAYOUT = { x: -43, z: -25, yaw: Math.PI * .76, scale: .9 } as const;

export const CITY_LAYOUT = { origin: [-143, .55, -59], yaw: Math.PI / 2, scale: .86 } as const;
export const HEARTLAKE_OFFSET = { x: 154, z: -40 } as const;

/** The southern rail bends around the miniature skyline before returning along the west. */
export const HEARTLAKE_RAILWAY = [
  [-60,62],[-60,32],[-60,-25],[-58,-43],[-45,-49],[14,-49],[40,-49],
  [51,-48],[60,-40],[62,-25],[62,-3],[60,18],[60,42],[60,73],
  [37,72],[23,63],[12,53],[-9,53],[-35,57],[-53,62],
] as const;

export const HEARTLAKE_ROADS = {
  north: [[26, 11], [27, -2], [22, -20], [17.5, -34], [24, -46], [31, -49]],
  south: [[26, 11], [30.5, 23], [28, 39], [28, 57], [33, 64], [51, 66], [58, 80], [57, 93]],
  width: 5,
  pavementWidth: 9,
} as const;

/** Closed promenade around the station garden, with outward branches at its rim. */
export const STATION_PLAZA_LOOP = {
  points: [[60, -42], [68, -39], [72, -31], [72, -14], [69, -6], [61, -3], [55, -7], [52.5, -16], [52.5, -30], [55, -39]],
  width: 5.6,
  pavementWidth: 8.4,
  surfaceY: .345,
} as const;

/** One continuous city-local alignment, from the station square into Heartlake City. */
export const STATION_HEARTLAKE_ROAD = {
  points: [[69, -6], [79, -2], [94, -2], [103, -7], [116, -15], [142, -26], [180, -29]],
  width: 5,
  pavementWidth: 9,
  surfaceY: .345,
  crossingX: 94,
  crossingZ: -2,
} as const;

/** Ramp the paving flush with the railway; outside the crossing both districts share a level. */
export function stationRoadHeight(x: number) {
  const distance = Math.abs(x - STATION_HEARTLAKE_ROAD.crossingX);
  const t = Math.max(0, Math.min(1, (6 - distance) / 4));
  return STATION_HEARTLAKE_ROAD.surfaceY + .155 * t * t * (3 - 2 * t);
}

export function cityPoint(x: number, y: number, z: number): [number, number, number] {
  return [CITY_LAYOUT.origin[0] + z * CITY_LAYOUT.scale, y, CITY_LAYOUT.origin[2] - x * CITY_LAYOUT.scale];
}

export function heartlakePoint(x: number, y: number, z: number) {
  return cityPoint(x + HEARTLAKE_OFFSET.x, y, z + HEARTLAKE_OFFSET.z);
}

/** The Monkie Kid entry shares the Heartlake road and garden bridge landing. */
export const MONKIE_LAYOUT = { x: 38, z: 96 } as const;
export function monkiePoint(x:number,y:number,z:number){return heartlakePoint(x+MONKIE_LAYOUT.x,y,z+MONKIE_LAYOUT.z);}
/** Registered to the entrance, carousel and Creative World ground contacts in the map.
 * Keep the existing building proportions while matching the district's footprint.
 * The vertical origin keeps the shared pedestrian surface at y=.87.
 */
export const EAST_DISTRICT_LAYOUT = { origin: [101.52, .694, -152.32], yaw: -.565, scale: .472, heightScale: .55 } as const;
export function ninjagoPoint(x:number,y:number,z:number):[number,number,number]{
  const {origin,yaw,scale}=EAST_DISTRICT_LAYOUT,c=Math.cos(yaw),s=Math.sin(yaw);
  return [origin[0]+(c*x+s*z)*scale,y,origin[2]+(-s*x+c*z)*scale];
}
export function ninjagoLocal(x:number,z:number):[number,number]{
  const {origin,yaw,scale}=EAST_DISTRICT_LAYOUT,c=Math.cos(yaw),s=Math.sin(yaw),dx=x-origin[0],dz=z-origin[2];
  return [(c*dx-s*dz)/scale,(s*dx+c*dz)/scale];
}
export function overlapsMonkieDistrict(x:number,z:number,padding=0){
  return z>MONKIE_LAYOUT.z-26-padding&&z<MONKIE_LAYOUT.z+171+padding&&x>MONKIE_LAYOUT.x-31-padding;
}

/** Used when planting the shared forecourt so the rotated auditorium stays clear. */
export function overlapsTheater(x: number, z: number, padding = 0) {
  const dx=x-THEATER_LAYOUT.x,dz=z-THEATER_LAYOUT.z,c=Math.cos(THEATER_LAYOUT.yaw),s=Math.sin(THEATER_LAYOUT.yaw);
  const lx=(c*dx-s*dz)/THEATER_LAYOUT.scale,lz=(s*dx+c*dz)/THEATER_LAYOUT.scale;
  return Math.abs(lx)<17+padding&&lz>-13-padding&&lz<17+padding;
}
