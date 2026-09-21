import {chromium} from 'playwright';
import {createServer} from 'vite';
import {mkdir,writeFile} from 'node:fs/promises';
import {routeSourceHash} from './visitor-route-sources.mjs';

const server=await createServer({server:{port:0,host:'127.0.0.1'},logLevel:'error'});
await server.listen();
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL??'chrome',headless:true});
try {
  const page=await browser.newPage();
  await page.route('**/src/bootstrap.ts*',route=>route.fulfill({contentType:'application/javascript',body:`
    import {createPark,PARK_BOUNDS} from '/src/park.ts';
    import {createParkNavigation} from '/src/park-navigation.ts';
    import {createParkVisitors} from '/src/park-visitors.ts';
    const park=await createPark(async()=>{});
    const navigation=createParkNavigation(park.world,PARK_BOUNDS);
    const visitors=await createParkVisitors(park.world,navigation);
    window.__bakedVisitors={records:visitors.exportRoutes(),stats:visitors.stats};
  `}));
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(()=>window.__bakedVisitors,null,{timeout:120000});
  const data=await page.evaluate(()=>window.__bakedVisitors);
  await mkdir('src/generated',{recursive:true});
  await writeFile('src/generated/visitor-routes.json',JSON.stringify({version:1,sourceHash:await routeSourceHash(),...data})+'\n');
  console.log(JSON.stringify(data.stats));
} finally {await browser.close();await server.close();}
