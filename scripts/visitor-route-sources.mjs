import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';

// These define static placement, collision surfaces and route planning. Changes
// require a fresh bake; UI, rendering and GPU animation do not change safe paths.
export const sources = ['back-plaza','brick-street','bricks','city-academies','creative-world','entrance',
  'heartlake-garden','heartlake-splash','heartlake-waterfront','kingdom-builders','kingdom-layout','kingdom-rides',
  'kingdom','lakefront','layout','lego-city','monkie-kid','ninjago-details','ninjago','park-base','park-navigation',
  'park-trees','park','restaurant-wharf','river-layout','river-surface','spatial-points','visitor-routes','visitor-route-cache','water-world'];
export async function routeSourceHash() {
  const hash=createHash('sha256');
  for(const source of sources)hash.update(source).update(await readFile(resolve('src',`${source}.ts`)));
  return hash.digest('hex');
}
