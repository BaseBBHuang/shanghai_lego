import {readFile} from 'node:fs/promises';
import {routeSourceHash} from './visitor-route-sources.mjs';

const data=JSON.parse(await readFile('src/generated/visitor-routes.json','utf8'));
if(data.version!==1||data.sourceHash!==await routeSourceHash()) {
  throw new Error('The park layout or navigation changed. Run npm run prepare:visitors before building.');
}
