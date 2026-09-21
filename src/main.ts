import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createIcons, Map, Orbit, PersonStanding, RotateCcw, Footprints, X, Navigation, Castle, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Zap } from 'lucide';
import { createPark, PARK_BOUNDS, PARK_OUTLINE } from './park';
import { ENTRANCE_LAYOUT, heartlakePoint, monkiePoint } from './layout';
import { BACK_PLAZA } from './back-plaza';
import { CREATIVE_WORLD, OBSERVATION_TOWER } from './creative-world';
import { LAKEFRONT } from './lakefront';
import { RESTAURANT_WHARF } from './restaurant-wharf';
import { LEGO_CITY } from './lego-city';
import { WATER_WORLD } from './water-world';
import { CITY_ACADEMIES } from './city-academies';
import { NINJAGO } from './ninjago';
import { KINGDOM } from './kingdom';
import { kingdomViewOffset } from './kingdom-layout';
import { prepareStaticPartitions, freezeStaticTransforms } from './scene-performance';
import { cacheStaticShadows } from './cached-shadows';
import { updateCameraDepth } from './camera-depth';
import { prepareStaticMeshes } from './static-meshes';
import { createGeometryDetail } from './geometry-detail';
import { prepareInstanceBatches } from './instance-batches';
import { createMinifigure } from './minifigure';
import { prepareParkNavigation } from './park-navigation';
import { createParkVisitors } from './park-visitors';
import { createCharacterMotion } from './character-motion';
import { createCharacterInput } from './character-input';
import { loadingStage, finishLoading } from './loading';
import { runLoadingWork } from './loading-work';
import visitorRoutes from './generated/visitor-routes.json';
import './style.css';

await loadingStage(12,'准备缤纷的积木底板',0);
type Landmark = { id: string; name: string; text: string; position: THREE.Vector3 | (() => THREE.Vector3); lookAt: THREE.Vector3 };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <main class="experience">
    <div id="scene" aria-label="乐高积木搭建的三维游乐园"></div>
    <button class="coast-locate" id="coastLocate" aria-label="回到海岸警卫学院" title="回到海岸警卫学院"><i data-lucide="navigation"></i></button>
    <header class="topbar">
      <div class="brand"><div class="brick-logo"></div><div class="brand-copy"><strong>BRICK WORLD</strong><span>一砖一瓦，拼出想象</span></div></div>
      <div class="top-actions"><button class="icon-button" id="mapBtn" aria-label="打开园区地图"><i data-lucide="map"></i></button></div>
    </header>
    <section class="intro" id="intro">
      <p class="eyebrow">A world built brick by brick</p>
      <h1>一块积木，<br>一个奇妙世界。</h1>
      <p class="intro-text">从彩色砖块到欢笑的小人，每一处惊喜都由积木搭建。走进乐高乐园，开启你的想象之旅。</p>
      <div class="brick-swatches" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </section>
    <nav class="view-switch" aria-label="查看模式"><button class="mode active" data-mode="overview" aria-pressed="true" aria-label="全景预览"><i data-lucide="orbit"></i><span>全景预览</span></button><button class="mode" data-mode="character" aria-pressed="false" aria-label="控制乐高小人"><i data-lucide="person-standing"></i><span>乐高小人</span></button></nav>
    <section class="panel" id="placePanel"><div class="panel-top"><div><p class="panel-label">NOW EXPLORING</p><p class="place-name">乐高乐园</p></div><span class="place-number">全景</span></div><p class="place-desc"></p><div class="meter"><div class="track"><i></i></div><span></span></div></section>
    <div class="places" id="places" aria-label="园区地标"></div>
    <div class="hint" id="hint"><i class="mouse"></i>左键旋转 · 右键平移 · 滚轮缩放</div>
    <div class="controls"><button class="control" id="resetBtn" aria-label="重置镜头"><i data-lucide="rotate-ccw"></i><span>重置视角</span></button><button class="control primary" id="tourBtn" aria-label="控制乐高小人游园"><i data-lucide="footprints"></i><span>小人游园</span></button></div>
    <section class="character-hud" id="characterHud" aria-label="小人游园控制" hidden>
      <div class="character-card"><div><span id="characterStatus">准备出发</span></div><button id="respawnBtn" title="回到大门" aria-label="让小人回到大门"><i data-lucide="rotate-ccw"></i><span>回到大门</span></button></div>
      <div class="direction-pad" role="group" aria-label="移动方向">
        <button data-control="up" aria-label="向前走" aria-pressed="false"><i data-lucide="arrow-up"></i></button>
        <button data-control="left" aria-label="向左走" aria-pressed="false"><i data-lucide="arrow-left"></i></button>
        <span class="pad-center" aria-hidden="true"><i data-lucide="footprints"></i></span>
        <button data-control="right" aria-label="向右走" aria-pressed="false"><i data-lucide="arrow-right"></i></button>
        <button data-control="down" aria-label="向后走" aria-pressed="false"><i data-lucide="arrow-down"></i></button>
      </div>
      <button class="sprint-button" data-control="run" aria-label="按住加速跑步" aria-pressed="false"><i data-lucide="zap"></i><strong>跑步</strong><span>按住加速</span></button>
      <div class="character-help"><span class="keyboard-help"><kbd>W A S D</kbd> / 方向键移动 · <kbd>Shift</kbd> 跑步 · </span><span class="touch-help">方向键移动 · 按住跑步键加速 · </span>拖动画面环顾<span class="keyboard-help"> · <kbd>Esc</kbd> 返回全景</span></div>
    </section>
    <div class="map-modal" id="mapModal" role="dialog" aria-modal="true" aria-label="园区地图" aria-hidden="true"><div class="map-card"><img src="/park-reference.webp" alt="上海乐高乐园度假区参考地图" /><button class="round-button" id="closeMap" aria-label="关闭地图"><i data-lucide="x"></i></button></div></div>
  </main>`;
createIcons({ icons: { Map, Orbit, PersonStanding, RotateCcw, Footprints, X, Navigation, Castle, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Zap } });

const scene = new THREE.Scene();
scene.background = new THREE.Color('#d9e8ef');
scene.fog = new THREE.Fog('#d9e8ef', 1600, 2800);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, .15, 3000);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1;
document.querySelector('#scene')!.append(renderer.domElement);

// A neutral studio environment gives the ABS plastic highlights without colour fog.
let environment: THREE.WebGLRenderTarget;
function restoreEnvironment() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  environment?.dispose();
  environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose(); pmrem.dispose();
}
restoreEnvironment();
renderer.domElement.addEventListener('webglcontextrestored', restoreEnvironment);
scene.environmentIntensity = .55;
scene.add(new THREE.HemisphereLight('#ffffff', '#b2bbd0', 1.1));
const sun = new THREE.DirectionalLight('#fff9ee', 2.4);
sun.position.set(-105, 220, 130);
sun.target.position.set(0, 0, (PARK_BOUNDS.minZ + PARK_BOUNDS.maxZ) / 2);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -310, right: 310, top: 310, bottom: -310, near: 1, far: 780 });
sun.shadow.bias = -.00015; sun.shadow.normalBias = .04;
sun.shadow.camera.updateProjectionMatrix();
scene.add(sun, sun.target);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: '#d9e8ef', roughness: .9 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -2.65; floor.receiveShadow = true; scene.add(floor);
await loadingStage(20,'正在拼搭乐园建筑',1);
const park = await createPark(fraction=>loadingStage(20+fraction*44,'正在拼搭乐园建筑',1)); scene.add(park.world);
await loadingStage(66,'铺好道路，连接每一处惊喜',2);
const walkSurface = await runLoadingWork(prepareParkNavigation(park.world, PARK_BOUNDS), fraction => loadingStage(66 + fraction * 2, '铺好道路，连接每一处惊喜', 2));
const visitors = await createParkVisitors(park.world, walkSurface, fraction => loadingStage(68 + fraction * 7, '邀请积木游客入园', 2), visitorRoutes.records);
park.addUpdate(visitors.update);
const player = createMinifigure(); scene.add(player.root);
const characterMotion = createCharacterMotion(player.root, walkSurface);
const parkBounds = new THREE.Box3().setFromObject(park.world).expandByScalar(16);
await loadingStage(76,'让每块积木各就各位',2);
await runLoadingWork(prepareStaticMeshes(park.world), fraction => loadingStage(76 + fraction * 6, '让每块积木各就各位', 2));
await runLoadingWork(prepareInstanceBatches(park.world), fraction => loadingStage(82 + fraction * 4, '整理园区的缤纷细节', 2));
await loadingStage(86,'为你的旅程做好准备',2);
const instanceBatches = await runLoadingWork(prepareStaticPartitions(park.world), fraction => loadingStage(86 + fraction * 4, '为你的旅程做好准备', 2));
freezeStaticTransforms(scene);
scene.matrixWorldAutoUpdate = false;
const geometryDetail = createGeometryDetail(park.world);
const shadowCache = cacheStaticShadows(renderer, scene, sun, geometryDetail.fullQuality);

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true; orbit.dampingFactor = .065;
orbit.enablePan = true; orbit.screenSpacePanning = true; orbit.zoomToCursor = true;
orbit.minDistance = 3; orbit.maxDistance = 1800;
orbit.maxPolarAngle = Math.PI * .495;
const characterCamera=camera.clone();
const characterOrbit=new OrbitControls(characterCamera,renderer.domElement);
characterOrbit.enabled=false;characterOrbit.enablePan=false;characterOrbit.enableDamping=true;characterOrbit.dampingFactor=.065;
characterOrbit.minDistance=5.5;characterOrbit.maxDistance=34;characterOrbit.minPolarAngle=.22;characterOrbit.maxPolarAngle=Math.PI*.42;
characterOrbit.touches.TWO=THREE.TOUCH.DOLLY_ROTATE;
const clock = new THREE.Clock();
let characterMode = false;
let characterPlaced = false;
let activeLandmark = 0;
let targetView: { pos: THREE.Vector3; at: THREE.Vector3 } | null = null;
const overviewTarget = V((PARK_BOUNDS.minX + PARK_BOUNDS.maxX) / 2, 3, (PARK_BOUNDS.minZ + PARK_BOUNDS.maxZ) / 2);
const overviewPosition = () => {
  const direction=V(.08,1,.72).normalize(),right=V(1,0,0).applyAxisAngle(V(0,1,0),Math.atan2(direction.x,direction.z));
  const up=V(0,0,0).crossVectors(direction,right).normalize(),tanY=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanX=tanY*camera.aspect;
  let distance=0;
  // Fit the cropped outline plus the tallest model, in landscape and portrait.
  for(const [x,z]of PARK_OUTLINE)for(const y of [0,65]){
    const p=V(x,y,z).sub(overviewTarget),depth=p.dot(direction);
    distance=Math.max(distance,depth+Math.abs(p.dot(right))/tanX,depth+Math.abs(p.dot(up))/tanY);
  }
  return overviewTarget.clone().addScaledVector(direction,distance*1.08);
};
const entranceTarget = V(ENTRANCE_LAYOUT.axisX, 5, 40);
const entrancePosition = () => entranceTarget.clone().add(V(0, 49, 64).multiplyScalar(Math.max(.72, 1.65 / camera.aspect)));
const streetTarget = V(0, 9, 23);
const streetPosition = () => streetTarget.clone().add(V(10, 60, 85).multiplyScalar(Math.max(.8, 1.7 / camera.aspect)));
const hotelTarget = V(29, 11, 20);
const hotelPosition = () => hotelTarget.clone().add(V(12, 43, 74).multiplyScalar(Math.max(.85, 1.45 / camera.aspect)));
const plazaTarget = V(...BACK_PLAZA.center);
const plazaPosition = () => plazaTarget.clone().add(V(45, 100, 90).multiplyScalar(Math.max(1, 1.7 / camera.aspect)));
const theaterTarget = V(...BACK_PLAZA.theater);
const theaterPosition = () => theaterTarget.clone().add(V(32, 39, 33).multiplyScalar(Math.max(.9, 1.4 / camera.aspect)));
const carouselTarget = V(...BACK_PLAZA.carousel);
const carouselPosition = () => carouselTarget.clone().add(V(38, 34, 14).multiplyScalar(Math.max(.95, 1.18 / camera.aspect)));
const lakeTarget = V(...LAKEFRONT.center);
const lakePosition = () => lakeTarget.clone().add(V(6, 63, 76).multiplyScalar(Math.max(1.12, 1.1 / camera.aspect)));
const restaurantTarget = V(...RESTAURANT_WHARF.restaurantTarget);
const restaurantPosition = () => restaurantTarget.clone().add(V(11, 60, 84).multiplyScalar(Math.max(1.1, 1.4 / camera.aspect)));
const wharfTarget = V(...RESTAURANT_WHARF.wharfTarget);
const wharfPosition = () => wharfTarget.clone().add(V(-13, 36, 47).multiplyScalar(Math.max(1, 1.1 / camera.aspect)));
const creativeTarget = V(CREATIVE_WORLD.x, 11, CREATIVE_WORLD.z);
const creativePosition = () => creativeTarget.clone().add(V(26, 94, 126).multiplyScalar(Math.max(1.1, 1.35 / camera.aspect)));
const coasterTarget = V(-38, 15, CREATIVE_WORLD.z - 4);
const coasterPosition = () => coasterTarget.clone().add(V(-43, 48, 67).multiplyScalar(Math.max(.9, 1.45 / camera.aspect)));
const observationTarget = V(OBSERVATION_TOWER.x, 31, CREATIVE_WORLD.z + OBSERVATION_TOWER.z);
const observationPosition = () => observationTarget.clone().add(V(55, 34, 73).multiplyScalar(Math.max(1.45, .9 / camera.aspect)));
const cityTarget = V(...LEGO_CITY.center);
const cityPosition = () => cityTarget.clone().add(V(37, 134, 163).multiplyScalar(Math.max(.98, 1.42 / camera.aspect)));
const coastTarget = V(...LEGO_CITY.coast);
// Match the map's north-up lagoon view in the district's rotated coordinate system.
const coastPosition = () => coastTarget.clone().add(V(73, 103, 8).multiplyScalar(Math.max(.8, .5 / camera.aspect)));
const drivingTarget = V(...LEGO_CITY.driving);
const drivingPosition = () => drivingTarget.clone().add(V(24, 68, 65).multiplyScalar(Math.max(.95, 1.1 / camera.aspect)));
const rescueTarget = V(...LEGO_CITY.rescue);
const rescuePosition = () => rescueTarget.clone().add(V(20, 43, 54).multiplyScalar(Math.max(.95, 1.2 / camera.aspect)));
const stationSquareTarget=V(...CITY_ACADEMIES.center);
const stationSquarePosition=()=>stationSquareTarget.clone().add(V(105,158,7).multiplyScalar(Math.max(.74,.49/camera.aspect)));
const architecturePosition=(target:readonly number[],offset:THREE.Vector3,fit=.75)=>()=>V(target[0],target[1],target[2]).add(offset.clone().multiplyScalar(Math.max(.85,fit/camera.aspect)));
const landmarks: Landmark[] = [
  // Whole-park overview is unnumbered.
  { id: 'overview', name: '乐高乐园', text: '在满是凸点的绿色底板上，发现由缤纷砖块拼搭的奇妙角落。', position: overviewPosition, lookAt: overviewTarget },
  // Start at the gate, then follow the entrance street to the right.
  { id: 'entrance', name: '乐园大门', text: '青绿滑道绕过蓝顶小楼，城堡与俏皮的卡通门柱守在另一侧。穿过乐高标识下的入口，开启乐园之旅。', position: entrancePosition, lookAt: entranceTarget },
  { id: 'street', name: '积木街道', text: '青绿屋顶下，蓝白窗格连成一整条积木街道。穿过底层通道，看看彩色小屋与一旁的乐高乐园酒店。', position: streetPosition, lookAt: streetTarget },
  { id: 'hotel', name: '乐高乐园酒店', text: '红黄条纹塔柱连着斜向延伸的紫白客房长廊，后方庭院里有水池、棕榈树和蓝色遮阳棚。', position: hotelPosition, lookAt: hotelTarget },
  { id:'east-layout',name:'入口右侧·幻影忍者与城堡',text:'从大门沿酒店右侧进入得宝街区，沿河向北抵达幻影忍者。南门连接小龙飞车与城堡广场，皇家竞技场、勇登高塔和巫师飞行器围绕绿地与街道展开。',position:()=>V(100,3,-43).add(V(-33,260,210).multiplyScalar(Math.max(1,1.15/camera.aspect))),lookAt:V(100,3,-43)},
  { id:'duplo-express',name:'得宝快车与彩色街区',text:'白色张拉棚覆盖彩色花形铺地，小火车沿环线驶过，蓝粉色小店连接城堡入口的林间步道。',position:architecturePosition(KINGDOM.duplo,kingdomViewOffset(60,75,-32),.85),lookAt:V(...KINGDOM.duplo)},
  // Castle district: south entrance, street, castle and northern rides.
  { id:'kingdom',name:'乐高城堡园区',text:'大门右侧的城堡园区由蓝色尖塔与灰石城垛围起。木筋房、皇家竞技场、勇登高塔和巫师飞行器沿浅色街道展开，两座门桥跨过蓝色水渠。',position:()=>V(...KINGDOM.center).add(kingdomViewOffset(178,238,-99).multiplyScalar(Math.max(1.14,1.18/camera.aspect))),lookAt:V(...KINGDOM.center)},
  { id:'wizard-flyers',name:'巫师飞行器',text:'蓝色半圆棚廊环绕木色旋转飞行设施，浅色林间步道连接蓝顶门桥、木屋小店与皇家竞技场。',position:architecturePosition(KINGDOM.wizard,kingdomViewOffset(37,44,-24),.8),lookAt:V(...KINGDOM.wizard)},
  { id:'kingdom-street',name:'城堡道路与街景',text:'两条步行路线在城堡广场汇合，路灯、蓝白座椅、彩旗门架和木筋小店沿路排列，连接入口广场、得宝区域与幻影忍者南门。',position:architecturePosition(KINGDOM.street,kingdomViewOffset(107,140,-65),1),lookAt:V(...KINGDOM.street)},
  { id:'royal-arena',name:'皇家竞技场',text:'棕色长屋与横向木筋门廊组成竞技场，马车沿绿地中的弯轨巡行，彩色帐篷和小店散落在道路两侧。',position:architecturePosition(KINGDOM.arena,kingdomViewOffset(50,64,-30),.85),lookAt:V(...KINGDOM.arena)},
  { id:'royal-hall',name:'城堡绿色屋顶街屋',text:'深色陡坡山墙与绿色长屋顶并排，蓝色老虎窗、木筋立面和条纹遮阳棚面向城堡南侧街道。',position:architecturePosition(KINGDOM.restaurant,kingdomViewOffset(67,80,-40),.85),lookAt:V(...KINGDOM.restaurant)},
  { id:'climbing-towers',name:'勇登高塔',text:'三座带城垛的细长塔柱立在广场中央，红色座椅沿立柱升降，蓝金旗帜与条纹帐篷围绕塔脚。',position:architecturePosition(KINGDOM.towers,kingdomViewOffset(36,47,-26),.8),lookAt:V(...KINGDOM.towers)},
  { id:'kingdom-castle',name:'飞龙城堡',text:'高低圆塔、蓝色尖顶与红旗立在灰石城垛上，绿色飞龙盘踞露台。后方绿色轨道与城堡站房连接。',position:architecturePosition(KINGDOM.castle,kingdomViewOffset(86,100,-45),.88),lookAt:V(...KINGDOM.castle)},
  { id:'flying-dragon',name:'飞龙过山车',text:'绿色双轨沿城堡后侧升高，在树林上方形成长回程、交叉弯道与连续转弯。龙头列车沿轨道运行。',position:architecturePosition(KINGDOM.dragon,kingdomViewOffset(117,170,-55),1),lookAt:V(...KINGDOM.dragon)},
  { id:'little-dragon',name:'小龙飞车',text:'绿色轨道绕着废墟圆塔形成紧凑回环，红顶站棚沿后侧展开。沿林间主街可到城堡广场与入口右侧的得宝街区。',position:architecturePosition(KINGDOM.little,kingdomViewOffset(44,58,-25),.82),lookAt:V(...KINGDOM.little)},
  // Continue north through Ninjago, then visit the central island.
  { id:'ninjago',name:'乐高幻影忍者园区',text:'错层绿顶楼、黑顶长馆和红顶长廊围绕灰墙水亭展开。樱花步道通往训练营、飞行设施与南侧小楼，桥下游船河道与悟空小侠相连。',position:()=>V(...NINJAGO.center).add(kingdomViewOffset(112,138,-58).multiplyScalar(Math.max(1,1/camera.aspect))),lookAt:V(...NINJAGO.center)},
  { id:'ninjago-entrances',name:'幻影忍者入口与步道',text:'北侧红门连接桥头林间弯路，樱花绿带夹着六边形铺地。主步道绕过训练场和水亭，穿过黑顶小楼旁的南门，沿林间步道通往城堡区。',position:()=>V(...NINJAGO.center).add(kingdomViewOffset(-60,150,-190).multiplyScalar(Math.max(.82,.88/camera.aspect))),lookAt:V(...NINJAGO.center)},
  { id:'ninjago-kai',name:'凯的空中竞技',text:'蓝色中心塔伸出六条飞行臂，彩色飞机座舱沿圆形场地旋转，黑色弯棚围住候乘区。',position:architecturePosition(NINJAGO.kai,kingdomViewOffset(37,50,12),.72),lookAt:V(...NINJAGO.kai)},
  { id:'ninjago-play',name:'幻影忍者训练场',text:'金顶绿亭与两座小平台由灰色台阶连接，两条红色封闭滑筒落入训练庭院。白棚、风火地画、金色训练环与红色机甲分布在樱花围栏内外。',position:architecturePosition(NINJAGO.play,kingdomViewOffset(43,54,-28),.86),lookAt:V(...NINJAGO.play)},
  { id:'ninjago-water',name:'幻影忍者八角水亭',text:'翘角黑顶与木色檐口盖住灰墙红柱，折角水湾环绕绿色岛台。红栏杆、双灯笼与三座黑顶小棚沿岸展开，浅色步道通向亭身。',position:architecturePosition(NINJAGO.water,kingdomViewOffset(46,55,-8),.85),lookAt:V(...NINJAGO.water)},
  { id:'ninjago-temple',name:'乐高幻影忍者之旅',text:'低矮红顶长廊与后侧黑顶场馆相接，白墙红柱的双层门楼挑起黑色四坡屋顶和金色塔尖。',position:architecturePosition(NINJAGO.temple,kingdomViewOffset(64,70,-38),.82),lookAt:V(...NINJAGO.temple)},
  { id:'ninjago-jay',name:'杰的重力训练营',text:'蓝色圆碗形训练台配有环形座席，蓝色立柱和灰色围板托起开口朝向广场的黑色弯棚。',position:architecturePosition(NINJAGO.jay,kingdomViewOffset(32,42,-23),.8),lookAt:V(...NINJAGO.jay)},
  { id: 'observation', name: '乐高乐园观光塔', text: '彩色积木拼成细长塔身，环形观景舱缓缓升降、旋转，从高处俯瞰展馆、河道与整个乐园。', position: observationPosition, lookAt: observationTarget },
  { id: 'creative', name: '创想世界', text: '红帽小人守在展馆入口，巨型彩色积木围起宽阔的绿色屋顶。红色飞车轨道绕过两侧，白色步桥连接湖畔广场。', position: creativePosition, lookAt: creativeTarget },
  { id: 'coaster', name: '乐高大飞车', text: '红色双轨绕着创想世界起伏盘旋，彩色列车穿过高弯与回环，沿河岸驶向下一段旅程。', position: coasterPosition, lookAt: coasterTarget },
  // Cross the rear of the park from Monkie Kid to Heartlake.
  { id:'monkie-kid',name:'乐高悟空小侠',text:'紫粉色街屋与绿色大馆围绕粉色步行轴线，翘檐门楼面向河岸。穿过石柱门架，游船沿花果山滑道驶入碧蓝水湾。',position:()=>V(...monkiePoint(37,4,73)).add(V(178,246,20).multiplyScalar(Math.max(.83,.46/camera.aspect))),lookAt:V(...monkiePoint(37,4,73))},
  { id:'monkie-hall',name:'悟空小侠绿色大馆',text:'绿色砖墙上叠起红黄蓝腰线，宽大的粉紫色屋顶带折角女儿墙，彩色招牌沿入口一字展开。',position:architecturePosition(monkiePoint(43,7,138),V(63,77,20),.7),lookAt:V(...monkiePoint(43,7,138))},
  { id:'monkie-street',name:'悟空小侠积木街屋',text:'连续错层的紫粉色平顶、蓝绿女儿墙与彩色店招，连接青瓦门楼和临水回廊。',position:architecturePosition(monkiePoint(19,5,70),V(63,93,12),.58),lookAt:V(...monkiePoint(19,5,70))},
  { id:'flower-fruit-mountain',name:'花果山冒险',text:'灰白积木山峰围绕高位洞口，双轨滑道落入水湾，黄色漂流船穿过岛屿、瀑布和石拱洞。',position:architecturePosition(monkiePoint(71,6,31),V(71,91,12),.65),lookAt:V(...monkiePoint(71,6,31))},
  { id:'monkie-waterway',name:'悟空小侠连通水道',text:'黄色船水湾穿过入口步桥，沿蓝紫色街屋外侧的河湾汇入主河。下方斜桥跨过连续的水面。',position:()=>V(...monkiePoint(-9,3,33)).add(V(92,142,4).multiplyScalar(Math.max(.85,.76/camera.aspect))),lookAt:V(...monkiePoint(-9,3,33))},
  { id: 'heartlake', name: '心湖城与水上乐园', text: '紫色街区连接飞行学院、滑水塔和双池摩托艇。蓝黄秋千与红黄小火车环绕林间步道。', position: () => V(...WATER_WORLD.center).add(V(100,145,4).multiplyScalar(Math.max(.95,1.12/camera.aspect))), lookAt: V(...WATER_WORLD.center) },
  { id:'blue-hall',name:'心湖城蓝色主楼',text:'淡紫折角屋顶、绿色附楼和双拱棚连接前侧三层彩色圆塔。',position:architecturePosition(WATER_WORLD.blueHall,V(31,40,14),.68),lookAt:V(...WATER_WORLD.blueHall)},
  { id:'splash-village',name:'心湖城戏水街区',text:'蓝、粉、黄三座彩顶塔围绕翻水桶，盘旋滑道连接浅水湾。肾形水池与椭圆戏水台通向三层圆塔和蓝色主楼。',position:()=>V(...WATER_WORLD.splashVillage).add(V(86,125,8).multiplyScalar(Math.max(.75,.42/camera.aspect))),lookAt:V(...WATER_WORLD.splashVillage)},
  { id:'splash-towers',name:'彩顶戏水塔',text:'三座积木屋顶、错层步桥、蓝色双滑道与两组盘旋滑道围绕中央翻水桶。',position:architecturePosition(WATER_WORLD.splash,V(43,60,9),.68),lookAt:V(...WATER_WORLD.splash)},
  { id:'heartlake-shops',name:'心湖城彩色街区',text:'连续的 L 形淡紫屋顶下，青顶入口塔、绿色花饰立面和紫色转角楼沿街展开。',position:architecturePosition(WATER_WORLD.shops,V(34,42,11),.68),lookAt:V(...WATER_WORLD.shops)},
  { id:'heartlake-waterfront',name:'心湖城滨水街区',text:'紫色屋顶下的彩色街区面向双池摩托艇，红白弯棚与扇形大厅相连。沿弯道穿过彩色门架，来到铁路与上海微缩建筑旁。',position:()=>V(...WATER_WORLD.waterfront).add(V(105,147,7).multiplyScalar(Math.max(.69,.39/camera.aspect))),lookAt:V(...WATER_WORLD.waterfront)},
  { id:'motorboats',name:'摩托艇双池',text:'黄色小艇环绕两座圆形码头，弯曲的红白棚廊连接岸边扇形大厅。',position:architecturePosition(WATER_WORLD.boats,V(43,62,5),.68),lookAt:V(...WATER_WORLD.boats)},
  { id:'heartlake-garden',name:'心湖城滨河园景',text:'弯道穿过彩色门架与铁路，蓝色河湾围绕微缩城市，白色步桥连接林间步道与创想世界。',position:()=>V(...heartlakePoint(-2,3,87)).add(V(165,231,12).multiplyScalar(Math.max(.85,.48/camera.aspect))),lookAt:V(...heartlakePoint(-2,3,87))},
  // Return down the left side through LEGO City.
  { id: 'city', name: '乐高城市', text: '红顶街区、警察局与救援学院环绕海岸水湾，薄荷绿餐厅守在林荫路边。穿过城市门架，沿着街道走向驾驶学校和小火车站。', position: cityPosition, lookAt: cityTarget },
  { id:'flight',name:'初级飞行学院',text:'白蓝候乘楼与折线雨棚面向林间道路，六架彩色飞机围绕白色中心塔旋转。',position:architecturePosition(WATER_WORLD.flight,V(33,47,12)),lookAt:V(...WATER_WORLD.flight)},
  { id: 'station-square', name: '城市火车站广场', text: '黄色平顶站房连接钟楼广场，铁路沿站台通向飞行学院，橙色廊架围合初级驾驶学校。', position:stationSquarePosition, lookAt:stationSquareTarget },
  { id:'station',name:'乐高城市火车站',text:'深蓝檐口围起三块黄色平顶，黑色双坡钟楼下是开敞柱廊和候车站台。',position:architecturePosition(CITY_ACADEMIES.station,V(33,44,36)),lookAt:V(...CITY_ACADEMIES.station)},
  { id:'junior-driving',name:'初级驾驶学校',text:'橙色边框围绕浅色屋顶与中庭，黄色小车沿露天练习车道驶过。',position:architecturePosition(CITY_ACADEMIES.junior,V(31,47,20)),lookAt:V(...CITY_ACADEMIES.junior)},
  { id:'city-hall',name:'城市钟楼街区',text:'红色错层屋顶下，彩色店铺、条纹遮阳棚与尖顶钟楼沿喷泉广场展开。',position:architecturePosition(CITY_ACADEMIES.hall,V(42,50,9)),lookAt:V(...CITY_ACADEMIES.hall)},
  { id: 'driving', name: '驾驶学校', text: '驾驶彩色小车，经过环岛、斑马线与红绿灯。橙色门柱围起一旁的初级驾驶学校，后方广场上喷泉轻轻跃动。', position: drivingPosition, lookAt: drivingTarget },
  { id: 'rescue', name: '救援学院', text: '四辆红色消防车停在开敞训练场内，彩色立面与车库门沿街排列，蓝白警察局就在旁边。', position: rescuePosition, lookAt: rescueTarget },
  { id: 'coast', name: '海岸警卫学院', text: '三条浅色棚顶下，红黄小艇驶向蓝色训练水湾。分叉码头、灯塔、救援船和瞭望台沿着岸边展开。', position: coastPosition, lookAt: coastTarget },
  // Finish at the waterfront and entrance plaza to close the circuit.
  { id: 'wharf', name: '乐高乐园游船', text: '蓝、橙、绿三层棚顶沿河展开，穿过红色门架，沿栏杆走向登船处。彩色积木雕塑与橙色门柱守在林荫路旁。', position: wharfPosition, lookAt: wharfTarget },
  { id: 'restaurant', name: '鳄鱼厨师餐厅', text: '白帽鳄鱼举着餐具迎接来客，尖拱小窗围绕绿色餐厅。浅色平顶嵌在红边之中，彩砖步道连接剧场、树林与河畔码头。', position: restaurantPosition, lookAt: restaurantTarget },
  { id: 'lake', name: '湖畔广场', text: '白色拱桥从创想世界入口斜跨湖湾，红绿游船停留在扇形喷泉前。沿着彩色遮阳棚和弧形林荫步道，走到红色 LEGO 圆形广场。', position: lakePosition, lookAt: lakeTarget },
  { id: 'theater', name: '积木剧场', text: '青绿外墙围起紫色舞台，三面黄色阶梯座席朝向舞台中央，灯光下的小人们正等待演出开始。', position: theaterPosition, lookAt: theaterTarget },
  { id: 'plaza', name: '奇趣积木城', text: '穿过积木街道，剧场、旋转木马和粉色小楼围绕广场展开。沿着彩色铺地，走到湖畔的喷泉旁。', position: plazaPosition, lookAt: plazaTarget },
  { id: 'carousel', name: '旋转积木派对', text: '蓝黄条纹顶下，彩色木马缓缓旋转。登上浅绿色台阶，开启一场轻快的积木派对。', position: carouselPosition, lookAt: carouselTarget },
];
function landmarkPosition(index: number) {
  const position = landmarks[index].position;
  return typeof position === 'function' ? position() : position.clone();
}
const requestedView = new URLSearchParams(location.search).get('view') ?? 'station-square';
const initialLandmark = Math.max(0, landmarks.findIndex(landmark => landmark.id === requestedView));
camera.position.copy(landmarkPosition(initialLandmark)); orbit.target.copy(landmarks[initialLandmark].lookAt); orbit.update();
const places = document.querySelector<HTMLDivElement>('#places')!;
landmarks.slice(1).forEach((landmark, index) => {
  const button = document.createElement('button'); button.className = 'place-chip'; button.dataset.index = String(index + 1);
  button.innerHTML = `<small>${String(index + 1).padStart(2, '0')}</small>${landmark.name}`; places.append(button);
});

function setLandmark(index: number) {
  activeLandmark = index;
  const referenceView=['coast','station-square','station','junior-driving','flight','city-hall','heartlake-waterfront','heartlake-garden','motorboats','heartlake-shops','splash-village','splash-towers','blue-hall','monkie-kid','monkie-waterway','monkie-street','flower-fruit-mountain','monkie-hall','east-layout','ninjago','ninjago-entrances','ninjago-temple','ninjago-water','ninjago-jay','ninjago-play','ninjago-kai','little-dragon','kingdom','kingdom-castle','flying-dragon','royal-arena','climbing-towers','wizard-flyers','kingdom-street','royal-hall','duplo-express'].includes(landmarks[index].id);
  document.querySelector('.experience')!.classList.toggle('coast-view', referenceView && !characterMode);
  const locateButton=document.querySelector<HTMLButtonElement>('#coastLocate')!;
  locateButton.title=`回到${landmarks[index].name}`;locateButton.setAttribute('aria-label',locateButton.title);
  const landmark = landmarks[index], no = index === 0 ? '全景' : String(index).padStart(2, '0');
  const attractionCount = landmarks.length - 1;
  document.querySelector('#intro')!.classList.toggle('hidden', characterMode || index !== 0);
  document.querySelector('.place-name')!.textContent = landmark.name;
  document.querySelector('.place-number')!.textContent = no;
  document.querySelector('.place-desc')!.textContent = landmark.text;
  document.querySelector('.meter span')!.textContent = index === 0 ? `${attractionCount} 个景点` : `${no} / ${String(attractionCount).padStart(2, '0')}`;
  document.querySelector<HTMLElement>('.track i')!.style.width = `${index === 0 ? 100 : index / attractionCount * 100}%`;
  places.querySelectorAll<HTMLButtonElement>('.place-chip').forEach(item => {
    const active = Number(item.dataset.index) === index;
    item.classList.toggle('active', active);
    if (active) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  if (index === 0) places.scrollTop = 0;
  else places.querySelector('.place-chip.active')?.scrollIntoView({ block: 'nearest' });
  if (!characterMode) targetView = { pos: landmarkPosition(index), at: landmark.lookAt.clone() };
}
places.addEventListener('click', event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.place-chip');
  if (button) setLandmark(Number(button.dataset.index));
});
orbit.addEventListener('start', () => { targetView = null; });
document.querySelector('#coastLocate')!.addEventListener('click',()=>setLandmark(activeLandmark));

const characterHud=document.querySelector<HTMLElement>('#characterHud')!;
const characterStatus=document.querySelector<HTMLElement>('#characterStatus')!;
const mapModal = document.querySelector('#mapModal')!;
const characterInput=createCharacterInput(characterHud,()=>characterMode&&!mapModal.classList.contains('show')&&!document.hidden);
const previousView={position:new THREE.Vector3(),target:new THREE.Vector3()};
const previousPlayerPosition=new THREE.Vector3();
const followOffset=new THREE.Vector3();
let followDistance=Infinity;

function updateModeUI() {
  document.querySelectorAll<HTMLButtonElement>('.mode').forEach(button => {
    const active = button.dataset.mode === (characterMode ? 'character' : 'overview');
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('.experience')!.classList.toggle('character-mode',characterMode);
  document.querySelector('#intro')!.classList.toggle('hidden', characterMode || activeLandmark !== 0);
  characterHud.hidden=!characterMode;
}
function activateOverview(reset = false) {
  if(characterMode) {
    characterMode=false;player.root.visible=false;characterInput.clear();
    characterOrbit.enabled=false;orbit.enabled=true;
    camera.position.copy(previousView.position);orbit.target.copy(previousView.target);
    orbit.update();
  }
  updateModeUI();setLandmark(reset?0:activeLandmark);
}
function centerPlayerCamera() {
  characterOrbit.enableDamping=false;characterOrbit.update();characterOrbit.enableDamping=true;
  characterOrbit.target.copy(player.root.position).add(V(0,.85,0));
  const fit=camera.aspect<.8?1.05:1;
  characterCamera.position.copy(characterOrbit.target).add(V(0,8.5*fit,13*fit));
  characterOrbit.update();followDistance=Infinity;updateFollowCamera();
}
function respawnPlayer() {
  characterInput.clear();
  const x=ENTRANCE_LAYOUT.axisX,z=ENTRANCE_LAYOUT.gateZ+10;
  player.root.position.set(x,walkSurface.heightAt(x,z,.67)??.67,z);
  player.root.rotation.y=Math.PI;characterPlaced=true;centerPlayerCamera();
}
function activateCharacter() {
  if(characterMode)return;
  previousView.position.copy(camera.position);previousView.target.copy(orbit.target);
  targetView=null;characterMode=true;player.root.visible=true;
  orbit.enableDamping=false;orbit.update();orbit.enableDamping=true;
  orbit.enabled=false;characterOrbit.enabled=true;
  if(!characterPlaced)respawnPlayer();else centerPlayerCamera();
  updateModeUI();setLandmark(activeLandmark);
  document.querySelector<HTMLButtonElement>('[data-mode="character"]')!.focus({preventScroll:true});
}
document.querySelectorAll<HTMLButtonElement>('.mode').forEach(button => button.addEventListener('click', () => button.dataset.mode === 'character' ? activateCharacter() : activateOverview()));
document.querySelector('#tourBtn')!.addEventListener('click', activateCharacter);
document.querySelector('#resetBtn')!.addEventListener('click', () => activateOverview(true));
document.querySelector('#respawnBtn')!.addEventListener('click', respawnPlayer);
function toggleMap(open: boolean) {
  characterInput.clear();orbit.enabled=!open&&!characterMode;characterOrbit.enabled=!open&&characterMode;
  mapModal.classList.toggle('show', open); mapModal.setAttribute('aria-hidden', String(!open));
  document.querySelector<HTMLButtonElement>(open ? '#closeMap' : '#mapBtn')!.focus();
}
document.querySelector('#mapBtn')!.addEventListener('click', () => toggleMap(true));
document.querySelector('#closeMap')!.addEventListener('click', () => toggleMap(false));
mapModal.addEventListener('click', event => { if (event.target === mapModal) toggleMap(false); });
addEventListener('keydown', event => {
  if(event.code==='Escape') {
    if(mapModal.classList.contains('show'))toggleMap(false);
    else if(characterMode)activateOverview();
  }
});
function updateFollowCamera(delta=0) {
  const distance=walkSurface.cameraDistance(characterOrbit.target,characterCamera.position);
  followDistance=delta>0&&distance>followDistance?THREE.MathUtils.lerp(followDistance,distance,1-Math.exp(-6*delta)):distance;
  camera.position.copy(characterCamera.position).sub(characterOrbit.target).setLength(followDistance).add(characterOrbit.target);
  camera.quaternion.copy(characterCamera.quaternion);
}
function updateCharacter(delta:number) {
  const input=characterInput.read();
  previousPlayerPosition.copy(player.root.position);
  const distance=characterMotion.update(input,characterCamera,delta);
  player.pose(distance,input.running,delta);
  followOffset.copy(player.root.position).sub(previousPlayerPosition);
  characterCamera.position.add(followOffset);characterOrbit.target.add(followOffset);
  characterOrbit.update();updateFollowCamera(delta);
  const status=distance>.0001?(input.running?'跑步中':'散步中'):input.forward||input.x?'换个方向试试':'拖动环顾';
  if(characterStatus.textContent!==status)characterStatus.textContent=status;
}
const drawingSize = new THREE.Vector2();
function renderScene() {
  updateCameraDepth(camera, parkBounds);
  scene.updateMatrixWorld();
  instanceBatches.update(camera);
  shadowCache.update(camera);
  geometryDetail.update(camera, renderer.getDrawingBufferSize(drawingSize).y);
  renderer.render(scene, camera);
}
function animate(time = 0) {
  const elapsed = clock.getDelta();
  const delta = Math.min(elapsed, .05);
  park.update(time);
  if (characterMode) updateCharacter(delta);
  else {
    if (targetView) {
      const alpha = 1 - Math.exp(-4 * Math.min(elapsed, .25));
      camera.position.lerp(targetView.pos, alpha); orbit.target.lerp(targetView.at, alpha);
      if (camera.position.distanceTo(targetView.pos) < .05 && orbit.target.distanceTo(targetView.at) < .05) targetView = null;
    }
    orbit.update();
  }
  renderScene();
}
function resizeScene() {
  characterInput.clear();
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
  characterCamera.aspect=camera.aspect;characterCamera.updateProjectionMatrix();
  if (!characterMode && typeof landmarks[activeLandmark].position === 'function') {
    targetView = null;
    camera.position.copy(landmarkPosition(activeLandmark));
    orbit.target.copy(landmarks[activeLandmark].lookAt);
    orbit.update();
  }
}
addEventListener('resize', resizeScene);
setLandmark(initialLandmark);
resizeScene();
await loadingStage(92,'正在点亮乐园的光影',3);
await renderer.compileAsync(scene,camera);
renderScene();
clock.getDelta();
renderer.setAnimationLoop(document.hidden?null:animate);
document.addEventListener('visibilitychange', () => {
  clock.getDelta();
  renderer.setAnimationLoop(document.hidden ? null : animate);
});
await finishLoading();
