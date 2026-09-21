import { finishWork, buildSection } from './loading-work';
import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { HEARTLAKE_ROADS, HEARTLAKE_RAILWAY } from './layout';
import { prepareHeartlakeGarden, createHeartlakeRiverCurve } from './heartlake-garden';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={cream:'#fff5d8',stone:'#e6e2c9',road:'#aaa99b',grass:'#83b34c',water:'#22b6e5',blue:'#238fce',navy:'#253f7d',aqua:'#78ccdf',teal:'#35a4ad',lilac:'#c4b2e8',purple:'#7447a4',pink:'#e85bb5',yellow:'#f6d33d',orange:'#ed9233',red:'#d83830',green:'#298a44',white:'#fff9e6'};
type Point=readonly [number,number];

/** The waterfront is modelled in the same local coordinates as its railway and connecting street. */
export function createHeartlakeWaterfront() { return finishWork(prepareHeartlakeWaterfront()); }

export function* prepareHeartlakeWaterfront(){
  yield 0;
  const world=new THREE.Group();yield 0.00549451;
  world.name='Heartlake reference waterfront';
  yield 0.01098901;
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
  yield 0.01648352;
  const boats:{group:THREE.Group;x:number;z:number;phase:number;radius:number}[]=[];
  function mesh(name:string,g:THREE.BufferGeometry,color:string,parent:THREE.Object3D=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.68,side:THREE.DoubleSide,shadowSide:THREE.BackSide}));
    const m=new THREE.Mesh(g,materials.get(color)!);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function surface(name:string,vertices:number[],indices:number[],color:string,parent:THREE.Object3D=world){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return mesh(name,g,color,parent);
  }
  function slab(name:string,outline:readonly Point[],y:number,h:number,color:string,parent:THREE.Object3D=world){
    const shape=new THREE.Shape();outline.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=mesh(name,g,color,parent);m.position.y=y;return m;
  }
  function group(name:string,x=0,z=0){const g=new THREE.Group();g.name=name;g.position.set(x,0,z);world.add(g);return g;}
  function oval(name:string,x:number,z:number,rx:number,rz:number,y:number,color:string){
    const m=mesh(name,new THREE.CylinderGeometry(1,1,.09,64),color);m.position.set(x,y,z);m.scale.set(rx,1,rz);return m;
  }
  function curve(points:readonly Point[],closed=false){const c=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),closed,'catmullrom',.42);c.arcLengthDivisions=1000;return c;}
  function ribbon(name:string,c:THREE.CatmullRomCurve3,width:number,color:string,height:(x:number,z:number)=>number,segments=350){
    const p:number[]=[],idx:number[]=[],columns=8;
    for(let i=0;i<=segments;i++){
      const a=c.getPointAt(i/segments),t=c.getTangentAt(i/segments);
      for(let j=0;j<=columns;j++){
        const d=(j/columns-.5)*width,x=a.x+t.z*d,z=a.z-t.x*d;
        p.push(x,height(x,z),z);
        if(i<segments&&j<columns){const k=i*(columns+1)+j;idx.push(k,k+columns+1,k+1,k+1,k+columns+1,k+columns+2);}
      }
    }
    return surface(name,p,idx,color);
  }
  function tube(name:string,points:THREE.Vector3[],radius:number,color:string,parent:THREE.Object3D=world){return mesh(name,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),Math.max(8,points.length*3),radius,6,false),color,parent);}
  function person(x:number,z:number,shirt:string,y=.38,br=b){
    br.visitor(x, y, z, shirt);
  }
  function palm(x:number,z:number,s=1){
    const p=b.at(x,.2,z,0,s);p.beam(V(0,0,0),V(.2,2.8,0),.22,.24,'#ac8d57');p.beam(V(.2,2.8,0),V(-.2,5.8,.15),.19,.22,'#b69b67');
    const v:number[]=[],idx:number[]=[];
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;const at=(r:number,y:number,side=0)=>[x+(-.2+Math.cos(a)*r+Math.sin(a)*side)*s,.2+y*s,z+(.15+Math.sin(a)*r-Math.cos(a)*side)*s];
      const k=v.length/3;v.push(...at(0,5.7),...at(1.3,6.4,.38),...at(3,5.1),...at(1.3,6.4,-.38));idx.push(k,k+1,k+2,k,k+2,k+3);
    }
    surface('Broad arched palm leaves',v,idx,C.green);
  }
  // Broad cream apron meets all three street branches; no grass wedges at the junction.
  yield 0.02197802;
  slab('Waterfront cream forecourt',[[-13,-7],[1,-7],[1,-20],[17,-20],[22,-10],[24,7],[27,14],[26,24],[21,37],[14,47],[-18,49],[-29,39],[-30,21],[-29,9],[-13,7]],.17,.13,C.cream);

  // A continuous north/south spline shares its junction with the station boulevard.
  yield 0.02747253;
  const spine=curve([...[...HEARTLAKE_ROADS.north].reverse(),...HEARTLAKE_ROADS.south.slice(1)]);
  yield 0.03296703;
  const railway=new THREE.CatmullRomCurve3(HEARTLAKE_RAILWAY.map(([x,z])=>V(x,0,z)),true,'catmullrom',.32);
  yield 0.03846154;
  railway.arcLengthDivisions=1000;
  yield 0.04395604;
  const trackSamples=railway.getSpacedPoints(700);
  function distanceToTrack(x:number,z:number){
    let distance=Infinity;
    for(let i=1;i<trackSamples.length;i++){
      const p=trackSamples[i-1],q=trackSamples[i],dx=q.x-p.x,dz=q.z-p.z;
      const t=THREE.MathUtils.clamp(((x-p.x)*dx+(z-p.z)*dz)/(dx*dx+dz*dz),0,1);
      distance=Math.min(distance,Math.hypot(x-p.x-t*dx,z-p.z-t*dz));
    }
    return distance;
  }
  function roadHeight(x:number,z:number){
    const ramp=THREE.MathUtils.clamp((5.2-distanceToTrack(x,z))/3.7,0,1);
    const end=THREE.MathUtils.smoothstep(z,142,150.4651162791);
    return .345+.155*ramp*ramp*(3-2*ramp)-.355*end;
  }
  yield 0.04945055;
  ribbon('Heartlake continuous cream sidewalk',spine,HEARTLAKE_ROADS.pavementWidth,C.cream,(x,z)=>roadHeight(x,z)-.031);
  yield 0.05494505;
  ribbon('Heartlake north south continuous road',spine,HEARTLAKE_ROADS.width,C.road,roadHeight);
  // A low road-coloured patch closes the three-way junction beneath every branch.
  yield 0.06043956;
  oval('Heartlake road junction',26,11,2.8,2.8,.30,C.road);
  yield 0.06593407;
  const roadSamples=spine.getSpacedPoints(450);
  function nearRoad(x:number,z:number,padding=0){
    return roadSamples.some((p,i)=>{
      if(!i)return false;const q=roadSamples[i-1],dx=p.x-q.x,dz=p.z-q.z;
      const t=THREE.MathUtils.clamp(((x-q.x)*dx+(z-q.z)*dz)/(dx*dx+dz*dz),0,1);
      return Math.hypot(x-q.x-t*dx,z-q.z-t*dz)<HEARTLAKE_ROADS.pavementWidth/2+padding;
    });
  }
  yield 0.07142857;
  for(let i=0,n=Math.ceil(spine.getLength()/1.65);i<n;i++){yield 0.07142857;
    const p=spine.getPointAt(i/n),q=spine.getPointAt(Math.min(1,(i+.43)/n));
    if(Math.hypot(p.x-26,p.z-11)<3||distanceToTrack(p.x,p.z)<1.3)continue;
    p.y=roadHeight(p.x,p.z)+.016;q.y=roadHeight(q.x,q.z)+.016;b.beam(p,q,.022,.08,C.white);
  }
  yield 0.07692308;
  const garden=(yield* buildSection(prepareHeartlakeGarden(spine,railway,roadHeight),0.07692308,0.08241758));yield 0.08241758;
  world.add(garden.world);

  // The large roof is one concave L, bounded by low lilac parapets and a gold coping.
  yield 0.08791209;
  const shop=group('Heartlake asymmetric L shaped pastel shops',7,2);yield 0.09340659;
  shop.scale.set(.84,1,.84);yield 0.0989011;
  const s=new Bricks(shop);
  yield 0.1043956;
  const footprint:Point[]=[[-17,-8],[-4,-8],[-4,-22],[10,-22],[10,7],[-17,7]];
  yield 0.10989011;
  slab('L shaped shop structure',footprint,.32,5.45,C.yellow,shop);
  yield 0.11538462;
  slab('L shaped purple fascia',footprint.map(([x,z])=>[x*1.015,z*1.015] as Point),5.77,.25,C.purple,shop);
  yield 0.12087912;
  slab('Continuous lilac L roof',footprint,6.02,.18,C.lilac,shop);
  yield 0.12637363;
  footprint.forEach(([x,z],i)=>{
    const [nx,nz]=footprint[(i+1)%footprint.length];
    s.beam(V(x,6.33,z),V(nx,6.33,nz),.19,.23,C.purple);s.beam(V(x,6.47,z),V(nx,6.47,nz),.055,.16,C.cream);
    if(i!==1)s.cylinder(x,6.4,z,.26,.26,C.yellow);
  });
  yield 0.13186813;
  for(const [x,z]of[[-8,-1],[6,-16]]){yield 0.13186813;
    s.box(x,6.2,z,1.8,.38,1.4,C.cream);s.box(x,6.58,z,2.05,.16,1.65,C.aqua);
    for(const side of [-1,1])s.box(x+side*.68,6.21,z+.75,.17,.37,.12,C.cream);
  }
  // Low west wing, striped soffit and the teal capped orange entrance tower.
  yield 0.13736264;
  s.box(-19,.35,.7,4,3.95,11.5,C.yellow);yield 0.14285714;
  s.box(-19,4.3,.7,4.5,.25,12,C.purple);yield 0.14835165;
  s.box(-19,4.55,.7,4.2,.12,11.65,C.lilac);
  yield 0.15384615;
  for(let i=0;i<16;i++){yield 0.15384615;s.box(-21+i*.27,4.05,6.75,.16,.26,.16,i%2?C.aqua:C.pink);}
  yield 0.15934066;
  s.box(-18.8,1,6.55,2.5,1.5,.1,C.pink);yield 0.16483516;
  s.box(-18.8,1.25,6.63,1.9,.8,.08,C.white);
  yield 0.17032967;
  s.box(-18.8,.4,7.15,2.5,.35,.7,C.yellow);
  yield 0.17582418;
  s.box(-15.7,.33,7.1,.35,7.8,1.5,C.orange);yield 0.18131868;
  s.box(-12.5,.33,7.1,.35,7.8,1.5,C.orange);
  yield 0.18681319;
  s.box(-14.1,3.2,7.1,3.55,4.5,1.5,C.yellow);
  yield 0.19230769;
  s.box(-14.1,3.45,7.92,3.25,.33,.13,C.purple);yield 0.1978022;
  s.box(-14.1,6.95,7.91,2.65,.35,.15,C.white);
  yield 0.2032967;
  s.box(-14.1,4.2,7.91,2.3,2.15,.12,C.cream);yield 0.20879121;
  s.box(-14.1,4.85,8.01,1.85,.92,.06,C.aqua);
  yield 0.21428571;
  s.box(-14.1,6.33,8.01,1.5,.29,.06,C.pink);
  yield 0.21978022;
  s.box(-14.1,2.95,7.92,3.55,.23,.5,C.aqua);yield 0.22527473;
  s.box(-14.1,7.7,7.1,3.8,.16,2,C.teal);
  yield 0.23076923;
  const cap=mesh('Entrance tower turquoise hipped cap',new THREE.CylinderGeometry(1,2.1,1.35,4),C.teal,shop);yield 0.23626374;
  cap.position.set(-14.1,8.49,7.1);yield 0.24175824;
  cap.rotation.y=Math.PI/4;yield 0.24725275;
  cap.scale.z=.6;
  yield 0.25274725;
  s.box(-14.1,.38,7.2,2.8,2.5,.25,'#78565a');
  // Yellow strip has orange door frames, turquoise windows and pink string courses.
  yield 0.25824176;
  s.box(-7.4,.33,7.08,9.9,2.65,.3,C.orange);yield 0.26373626;
  s.box(-7.4,3.04,7.09,9.9,2.54,.28,C.yellow);
  yield 0.26923077;
  for(const y of [2.82,5.6]){yield 0.26923077;s.box(-7.4,y,7.26,10.1,.16,.24,C.pink);s.box(-7.4,y+.16,7.28,10.1,.14,.28,C.aqua);}
  yield 0.27472527;
  for(const x of [-10.7,-4.1]){yield 0.27472527;
    s.box(x,.78,7.29,1.9,1.73,.12,C.aqua);s.box(x+.04,.96,7.37,1.2,1.32,.05,'#659ac0');
    s.box(x+.04,1.55,7.43,1.3,.07,.05,C.cream);s.box(x+.04,1.0,7.43,.07,1.27,.05,C.cream);
    s.box(x,3.69,7.27,.9,1.17,.12,'#71b66e');
  }
  yield 0.28021978;
  for(const x of [-8.15,-6.9]){yield 0.28021978;s.box(x,.4,7.27,1.08,2.08,.16,'#7ac271');s.box(x,.63,7.38,.76,1.57,.05,C.yellow);s.box(x,.8,7.42,.58,1.15,.04,C.aqua);}
  // Tall lime frame surrounds the unmistakable pink zigzag facade.
  yield 0.28571429;
  s.box(.4,.34,7.28,6.15,7.6,.65,C.green);yield 0.29120879;
  s.box(.4,.53,7.65,5.3,6.86,.14,C.aqua);
  yield 0.2967033;
  const mural:Point[]=[[-2.04,7.1],[1.62,7.1],[.5,5.94],[1.54,4.86],[-.17,3.83],[1.3,2.61],[.48,1.47],[-1.86,1.47],[-.63,2.75],[-1.85,3.79],[-.71,4.84],[-1.97,5.91]];
  yield 0.3021978;
  const mp:number[]=[],mi:number[]=[];yield 0.30769231;
  mural.forEach(([x,y])=>mp.push(x,y,7.75));
  yield 0.31318681;
  const triangles=THREE.ShapeUtils.triangulateShape(mural.map(([x,y])=>new THREE.Vector2(x,y)),[]);yield 0.31868132;
  triangles.forEach(t=>mi.push(...t));yield 0.32417582;
  surface('Pink zigzag mural',mp,mi,C.pink,shop);
  yield 0.32967033;
  for(const [x,y]of[[-1.84,5.15],[2.15,6.45],[2.03,3.32],[-1.7,2.35]]){yield 0.32967033;s.box(x,y,7.79,.7,.78,.05,'#70bd67');}
  yield 0.33516484;
  s.box(.4,.35,7.84,2.35,2.03,.12,C.purple);yield 0.34065934;
  for(const x of [-.14,.95]){yield 0.34065934;s.box(x,.47,7.94,.92,1.77,.06,C.green);s.box(x,.65,7.99,.69,1.42,.04,'#a4d975');}
  yield 0.34615385;
  for(const x of [-2.65,3.42]){yield 0.34615385;s.box(x,7.76,7.3,.25,1.5,.28,C.green);}
  yield 0.35164835;
  for(let i=0;i<5;i++){yield 0.35164835;const a=i*Math.PI/4,petal=mesh('Teal flower crown',new THREE.CylinderGeometry(.57,.57,.32,12),i%2?C.aqua:C.teal,shop);petal.rotation.x=Math.PI/2;petal.position.set(.4+Math.cos(a)*1.06,8.12+Math.sin(a)*1.02,7.46);}
  yield 0.35714286;
  const flower=mesh('Golden flower centre',new THREE.CylinderGeometry(.42,.42,.38,16),C.yellow,shop);yield 0.36263736;
  flower.rotation.x=Math.PI/2;yield 0.36813187;
  flower.position.set(.4,8.14,7.7);
  // Chamfered red/purple corner, pointed dormers and cream shop panel.
  yield 0.37362637;
  const corner:Point[]=[[3.65,3.2],[10.4,3.2],[10.4,6.2],[8.95,7.65],[3.65,7.65]];
  yield 0.37912088;
  slab('Purple chamfered corner tower',corner,.35,6.05,C.purple,shop);
  yield 0.38461538;
  slab('Corner red string course',corner,3.27,.45,C.red,shop);yield 0.39010989;
  slab('Corner yellow cornice',corner,3.09,.18,C.yellow,shop);
  yield 0.3956044;
  s.box(6.18,.85,7.72,4.6,1.93,.1,C.yellow);yield 0.4010989;
  s.box(6.18,1.1,7.81,4.05,1.43,.08,C.navy);yield 0.40659341;
  s.box(6.18,1.29,7.87,3.62,1.05,.035,C.cream);
  yield 0.41208791;
  for(const x of [4.65,6.15,7.65]){yield 0.41208791;s.box(x,3.89,7.72,.91,1.55,.12,C.red);s.box(x,4.13,7.81,.5,1.14,.045,'#80bf71');}
  yield 0.41758242;
  for(const z of [3.95,5.2]){yield 0.41758242;s.box(10.47,1,z,.11,1.65,.85,C.aqua);s.box(10.54,1,z,.07,1.7,.07,C.cream);}
  yield 0.42307692;
  for(const x of [4.73,6.7]){yield 0.42307692;
    surface('Pointed lilac dormer',[x-.83,5.45,7.92,x+.83,5.45,7.92,x,7.02,7.47],[0,1,2],C.navy,shop);
    surface('Dormer red inset',[x-.4,5.6,7.95,x+.4,5.6,7.95,x,6.52,7.67],[0,1,2],C.red,shop);
  }
  yield 0.42857143;
  surface('Tall purple corner swept gable',[8.1,6.2,7.67,10.4,6.2,6.2,10.4,9.9,3.2,8.1,9.2,4],[0,1,2,0,2,3],C.purple,shop);
  // East terrace, slanted display, and navy rear service awning.
  yield 0.43406593;
  s.box(13.4,.32,0,6.1,4.35,8.4,C.aqua);yield 0.43956044;
  s.box(13.4,4.68,0,6.6,.24,8.9,C.pink);yield 0.44505495;
  s.box(13.4,4.92,0,6.1,.13,8.4,C.aqua);
  yield 0.45054945;
  for(const side of [-1,1]){yield 0.45054945;s.box(13.4,5.08,side*4.2,6.5,.2,.2,C.pink);}
  yield 0.45604396;
  s.box(16.5,5.08,0,.2,.2,8.5,C.pink);yield 0.46153846;
  s.box(13.4,.85,4.26,4.7,2.75,.12,C.cream);
  yield 0.46703297;
  const display=mesh('Tilted rooftop display frame',new THREE.BoxGeometry(3.9,2.5,.18),C.white,shop);yield 0.47252747;
  display.position.set(13.5,6.6,.4);yield 0.47802198;
  display.rotation.x=-.25;yield 0.48351648;
  display.rotation.y=.25;
  yield 0.48901099;
  const displayGlass=mesh('Tilted rooftop display glass',new THREE.BoxGeometry(3.36,1.88,.035),C.aqua,display);yield 0.49450549;
  displayGlass.position.set(0,0,.11);
  yield 0.5;
  s.box(13.4,5.9,-7.2,6.7,.3,5.7,C.navy);
  yield 0.50549451;
  for(const x of [10.3,16.5]){yield 0.50549451;for(const z of [-9.9,-4.5])s.box(x,.4,z,.18,5.5,.18,C.purple);}
  yield 0.51098901;
  for(let i=0;i<16;i++){yield 0.51098901;s.box(10.2+i*.4,5.58,-4.3,.2,.28,.12,i%2?C.cream:C.yellow);}
  yield 0.51648352;
  s.finish();
  // Café terrace in front of the low annex.
  yield 0.52197802;
  for(const [x,z]of[[18,7.5],[21,7],[21,9.5]]){yield 0.52197802;
    b.cylinder(x,.34,z,.06,1.05,C.cream);b.cylinder(x,1.39,z,.68,.1,C.white);
    b.cylinder(x,.3,z,.055,2.6,C.cream);const umbrella=mesh('Cream cafe parasol',new THREE.ConeGeometry(1.25,.48,8),C.white);umbrella.position.set(x,3.15,z);
    for(const a of [0,Math.PI])b.cylinder(x+Math.cos(a)*1.1,.35,z,.33,.45,C.white);
  }

  // Twin lobes share one organic basin; the roof arms terminate at fixed round islands.
  yield 0.52747253;
  const lagoon:Point[]=[[-24,35],[-24,29],[-20,25],[-14,23],[-10,24],[-4,22],[2,20],[8,21],[14,23],[18,28],[18,35],[13,41],[4,44],[-7,47],[-17,44],[-22,40]];
  yield 0.53296703;
  const shore=curve(lagoon,true),outline=shore.getPoints(220).map(p=>[p.x,p.z] as Point);
  yield 0.53846154;
  slab('Motorboats cream organic coping',outline,.24,.16,C.cream);
  yield 0.54395604;
  const waterOutline=outline.map(([x,z])=>[-3+(x+3)*.978,33+(z-33)*.962] as Point);
  yield 0.54945055;
  const water=slab('Motorboats twin blue basin',waterOutline,.4,.055,C.water);yield 0.55494505;
  water.castShadow=false;
  yield 0.56043956;
  const railPoints=shore.getSpacedPoints(130);
  yield 0.56593407;
  for(let i=0;i<railPoints.length-1;i++){yield 0.56593407;
    const p=railPoints[i],q=railPoints[i+1];if(p.z>38&&p.x>-20)continue;
    b.beam(V(p.x,.93,p.z),V(q.x,.93,q.z),.065,.065,C.navy);b.beam(V(p.x,.56,p.z),V(q.x,.56,q.z),.055,.055,C.aqua);
    b.box(p.x,.39,p.z,.07,.63,.07,C.navy);
  }
  yield 0.57142857;
  for(const [x,z]of[[-22.7,29],[-20,26.2],[-14.2,24.2],[-9.6,25.2],[-3.8,23.1],[2.8,21.5],[8,22.6]]){yield 0.57142857;oval('Pale coping stepping stone',x,z,.65,.48,.51,C.stone);}
  yield 0.57692308;
  for(const [cx,cz,r]of[[-13,33,5.8],[5,31.7,6.05]]){yield 0.57692308;
    oval('Fixed motorboat loading island',cx,cz,3,2.6,.51,C.cream);
    for(const radius of [r-.43,r+.48]){
      const wake=mesh('Circular boat wake',new THREE.TorusGeometry(radius,.045,5,96),'#74d9f3');wake.rotation.x=-Math.PI/2;wake.position.set(cx,.47,cz);wake.castShadow=false;
    }
    for(let i=0;i<4;i++){
      const boat=group('Yellow motorboat',cx,cz),bb=new Bricks(boat);
      const hull:Point[]=[[-.62,-1.22],[.62,-1.22],[.86,-.55],[.78,.85],[.4,1.3],[-.4,1.3],[-.78,.85],[-.86,-.55]];
      slab('Yellow boat hull',hull,.48,.37,C.yellow,boat);bb.box(0,.84,-.15,1.08,.14,1.48,'#845447');
      for(const dx of [-.29,.29]){bb.box(dx,.95,-.35,.48,.43,.28,C.navy);bb.box(dx,.98,.15,.37,.48,.24,C.yellow);bb.cylinder(dx,1.46,.15,.17,.28,'#f7d995');}
      bb.box(0,.91,.79,1.05,.35,.11,C.aqua);bb.box(0,.89,-1.12,.85,.53,.17,i%2?C.purple:C.blue);
      bb.finish();boats.push({group:boat,x:cx,z:cz,phase:i*Math.PI/2+(cx<0?.35:0),radius:r});
    }
    // The island railing is open at the covered bridge landing.
    for(let i=0;i<24;i++){
      const a=i/24*Math.PI*2,q=(i+1)/24*Math.PI*2;if(a>.15&&a<2.65)continue;
      const x=cx+Math.cos(a)*2.95,z=cz+Math.sin(a)*2.55;
      b.box(x,.55,z,.055,.63,.055,C.blue);b.beam(V(x,1.18,z),V(cx+Math.cos(q)*2.95,1.18,cz+Math.sin(q)*2.55),.055,.055,C.blue);
    }
  }
  // Wide radial south hall: a convex cambered roof, sloping to the orange perimeter columns.
  yield 0.58241758;
  const fanCenter=V(-3,0,30),start=.14*Math.PI,end=.79*Math.PI,inner=11.3,outer=19;
  yield 0.58791209;
  const fanOutline:Point[]=[];
  yield 0.59340659;
  for(const side of [0,1]){yield 0.59340659;for(let i=0;i<=90;i++){
    const a=start+(end-start)*(side?1-i/90:i/90),r=side?inner:outer;
    fanOutline.push([fanCenter.x+Math.cos(a)*r,fanCenter.z+Math.sin(a)*r]);
  }}
  yield 0.5989011;
  slab('Curved canopy promenade',fanOutline,.22,.23,C.stone);
  function fanHeight(t:number){return 4.55-.98*t+.36*Math.sin(t*Math.PI);}
  yield 0.6043956;
  for(let i=0;i<42;i++){yield 0.6043956;
    const a=start+(end-start)*i/42,aa=start+(end-start)*(i+1)/42,vertices:number[]=[],indices:number[]=[];
    for(let k=0;k<=10;k++)for(const theta of [a,aa]){const t=k/10,r=inner+(outer-inner)*t;vertices.push(fanCenter.x+Math.cos(theta)*r,fanHeight(t),fanCenter.z+Math.sin(theta)*r);}
    for(let k=0;k<10;k++){const o=k*2;indices.push(o,o+1,o+2,o+1,o+3,o+2);}
    surface('Radial red white fan stripe',vertices,indices,i%2?C.white:C.red);
    for(const r of [inner,outer]){
      const y=r===inner?fanHeight(0):fanHeight(1);b.beam(V(fanCenter.x+Math.cos(a)*r,y-.12,fanCenter.z+Math.sin(a)*r),V(fanCenter.x+Math.cos(aa)*r,y-.12,fanCenter.z+Math.sin(aa)*r),.24,.07,i%2?C.white:C.red);
    }
  }
  yield 0.60989011;
  for(let i=0;i<=12;i++){yield 0.60989011;
    const a=start+(end-start)*i/12;
    for(const r of [inner+.1,outer-.2]){
      const x=fanCenter.x+Math.cos(a)*r,z=fanCenter.z+Math.sin(a)*r;
      b.box(x,.43,z,.17,(r>15?3.56:4.5)-.43,.17,C.orange);b.box(x,.43,z,.22,.65,.22,C.green);
    }
  }
  // Two S-shaped barrel vaults actually overlap the radial hall at their southern ends.
  yield 0.61538462;
  for(const points of [ [[-12.2,41],[-12,38.2],[-14,36],[-16,34],[-16,31]], [[2.4,40.7],[2.2,37.4],[4,34.7],[7.4,32.3],[7.5,29]] ] as Point[][]){yield 0.61538462;
    const c=curve(points),segments=30,width=2.45;
    ribbon('Winding covered loading walkway',c,width,C.stone,()=>.63,90);
    for(let i=0;i<segments;i++){
      const vertices:number[]=[],indices:number[]=[];
      for(let j=0;j<2;j++){
        const p=c.getPointAt((i+j)/segments),t=c.getTangentAt((i+j)/segments);
        for(let k=0;k<=12;k++){const a=k/12*Math.PI,offset=Math.cos(a)*width/2;vertices.push(p.x+t.z*offset,3.52+Math.sin(a)*1.1,p.z-t.x*offset);}
      }
      for(let k=0;k<12;k++)indices.push(k,k+1,k+13,k+1,k+14,k+13);
      surface('Winding barrel vault stripe',vertices,indices,i%2?C.white:C.red);
    }
    for(let i=0;i<=6;i++){
      const p=c.getPointAt(i/6),t=c.getTangentAt(i/6);
      for(const side of [-1,1]){
        const x=p.x+t.z*width*.47*side,z=p.z-t.x*width*.47*side;
        b.box(x,.62,z,.16,2.92,.16,C.orange);b.box(x,.62,z,.2,.6,.2,C.green);
      }
    }
  }
  // Tiny yellow bridge between the two loading islands.
  yield 0.62087912;
  for(let i=0;i<9;i++){yield 0.62087912;
    const x=-7.8+i*.65,y=.57+Math.sin(i/8*Math.PI)*1.2;b.box(x,y,34.2,.65,.12,1.25,C.yellow);
    for(const side of [-1,1]){b.box(x,y,34.2+side*.6,.07,.95,.07,C.blue);if(i<8){const yy=.57+Math.sin((i+1)/8*Math.PI)*1.2;b.beam(V(x,y+.95,34.2+side*.6),V(x+.65,yy+.95,34.2+side*.6),.1,.1,C.yellow);}}
  }
  // Alternating blue/yellow triangular sail cloths along the north bank.
  yield 0.62637363;
  for(const [x,z,flip,color]of[[-21,21,0,C.blue],[-16,20.1,1,C.yellow],[-6,19.1,1,C.yellow],[-.8,17.5,0,C.blue],[4.2,19,1,C.yellow]] as const){yield 0.62637363;
    const coords=[V(x-2.1,3.55,z+1.3),V(x+2.1,3.55,z+1.3),V(x+(flip?2.1:-1.1),5.2,z-1.3)];
    surface('Triangular blue yellow sail',coords.flatMap(p=>[p.x,p.y,p.z]),[0,1,2],color);
    for(const p of coords)b.box(p.x,.32,p.z,.08,p.y-.32,.08,C.white);
  }
  // The separate lime kiosk has a turquoise flat roof with a raised magenta lip.
  yield 0.63186813;
  const kiosk=group('Lime kiosk with pink parapet and aqua roof',20.3,21.8),k=new Bricks(kiosk);
  yield 0.63736264;
  k.box(0,.33,0,7.7,2.3,5.9,'#b3cc4a');yield 0.64285714;
  k.box(0,.33,0,8,.24,6.2,C.purple);yield 0.64835165;
  k.box(0,2.63,0,8.5,.16,6.8,C.pink);yield 0.65384615;
  k.box(0,2.79,0,8,.12,6.3,C.aqua);
  yield 0.65934066;
  for(const x of [-4.05,4.05]){yield 0.65934066;k.box(x,2.89,0,.18,.36,6.65,C.pink);}
  yield 0.66483516;
  for(const z of [-3.22,3.22]){yield 0.66483516;k.box(0,2.89,z,8.25,.36,.18,C.pink);}
  yield 0.67032967;
  for(const x of [-2.8,-.6,1.8]){yield 0.67032967;k.box(x,.75,3.01,1.65,1.3,.08,C.yellow);k.box(x,.86,3.08,1.34,.97,.05,'#93c987');}
  yield 0.67582418;
  for(let i=0;i<18;i++){yield 0.67582418;
    const aw=mesh('Kiosk striped awning',new THREE.BoxGeometry(.42,.1,1.15),i%2?C.aqua:C.yellow,kiosk);aw.position.set(-3.8+i*.44,2.2,3.38);aw.rotation.x=.23;
  }
  yield 0.68131868;
  k.finish();

  // Colorful entrance portal straddles the road; the golden flat canopy sits alongside it.
  yield 0.68681319;
  const gate=group('Heartlake colourful street gateway',28.1,61),gb=new Bricks(gate);
  yield 0.69230769;
  for(const x of [-4.05,4.05]){yield 0.69230769;
    gb.box(x,.25,0,1.7,.45,1.7,C.purple);gb.box(x,.7,0,.78,7.9,.8,C.cream);
    for(let i=0;i<11;i++)gb.box(x+(i%2?.23:-.23),1+i*.64,.43,.36,.33,.055,[C.blue,C.yellow,C.pink,C.purple][i%4]);
    gb.box(x,8.1,0,1.6,.28,1.3,C.yellow);gb.box(x,8.38,0,.8,.35,.9,C.blue);gb.cylinder(x,8.8,0,.33,.46,C.purple);
  }
  yield 0.6978022;
  gb.box(0,6.3,0,8.4,.74,.55,C.teal);yield 0.7032967;
  gb.box(0,6.4,.33,5.75,.49,.065,C.navy);
  // Small white inset brick motif is part of the arch, rather than a floating place marker.
  yield 0.70879121;
  for(let i=0;i<11;i++){yield 0.70879121;gb.box(-2.2+i*.42,6.54,.39,.26,.18+(i%3)*.07,.04,C.cream);}
  yield 0.71428571;
  gb.finish();
  yield 0.71978022;
  b.box(20,3.24,58,5.9,.18,9.7,C.yellow);yield 0.72527473;
  b.box(20,3.43,58,5.15,.08,8.85,'#e8ae23');
  yield 0.73076923;
  for(const x of [17.3,22.7]){yield 0.73076923;b.box(x,3.48,58,.22,.25,9.6,C.yellow);for(const z of [53.5,62.5])b.box(x,.3,z,.13,2.94,.13,C.yellow);}
  yield 0.73626374;
  for(const z of [53.25,62.75]){yield 0.73626374;b.box(20,3.48,z,5.6,.25,.22,C.yellow);}
  yield 0.74175824;
  for(let i=0;i<20;i++){yield 0.74175824;for(const x of [17,23])b.box(x,3.19,53.25+i*.5,.32,.1,.25,i%2?C.white:C.yellow);}

  // Shanghai miniature island, outlined by the blue river rather than a rectangular base.
  yield 0.74725275;
  const river=createHeartlakeRiverCurve();
  yield 0.75274725;
  const riverSamples=river.getSpacedPoints(250);
  yield 0.75824176;
  const city=group('Shanghai miniature skyline',-3,66),cb=new Bricks(city);
  // Pearl tower: three splayed supports, observation spheres, stacked shafts and needle.
  yield 0.76373626;
  cb.cylinder(-4,.23,0,1.8,.2,C.stone);
  yield 0.76923077;
  for(let i=0;i<3;i++){yield 0.76923077;
    const a=i*Math.PI*2/3;cb.beam(V(-4+Math.cos(a)*1.5,.43,Math.sin(a)*1.5),V(-4,3.65,0),.28,.3,'#d9c8b4');
  }
  yield 0.77472527;
  for(const x of [-4.4,-4,-3.6]){yield 0.77472527;cb.cylinder(x,2.9,0,.13,11.2,'#dfc8b1');}
  yield 0.78021978;
  for(const [y,r]of[[4.3,1.16],[12.05,.84],[15.1,.27]]){yield 0.78021978;
    const sphere=mesh('Pearl tower rose observation sphere',new THREE.SphereGeometry(r,24,12),'#c26b8c',city);sphere.position.set(-4,y,0);sphere.scale.y=.62;
    cb.cylinder(-4,y-.1,0,r*1.03,.16,'#924563');
  }
  yield 0.78571429;
  cb.cylinder(-4,12.1,0,.12,5.2,'#e6c7a1');yield 0.79120879;
  cb.cylinder(-4,17.3,0,.055,1.1,C.yellow);
  // Twisting Shanghai Tower, with a narrowing crown and vertical glass ribs.
  yield 0.7967033;
  const tower=mesh('Tapered twisting Shanghai Tower',new THREE.CylinderGeometry(.36,1.25,18.6,8,18), '#76a2d1',city);yield 0.8021978;
  tower.position.set(.25,9.62,-2.4);
  yield 0.80769231;
  const pos=tower.geometry.attributes.position;
  yield 0.81318681;
  for(let i=0;i<pos.count;i++){yield 0.81318681;const y=pos.getY(i),a=(y/18.6+.5)*.64,x=pos.getX(i),z=pos.getZ(i);pos.setXYZ(i,x*Math.cos(a)-z*Math.sin(a),y,x*Math.sin(a)+z*Math.cos(a));}yield 0.81868132;
  tower.geometry.computeVertexNormals();
  yield 0.82417582;
  for(let i=0;i<8;i++){yield 0.82417582;
    const a=i*Math.PI/4,points:THREE.Vector3[]=[];
    for(let j=0;j<=18;j++){const t=j/18,r=1.25-.89*t;points.push(V(.25+Math.cos(a+t*.64)*r,.32+t*18.6,-2.4+Math.sin(a+t*.64)*r));}
    tube('Shanghai Tower glass ribs',points,.024,'#b4dcde',city);
  }
  // World Financial Center: tapering glass sides and an actual open trapezoid at the top.
  yield 0.82967033;
  const wf=cb.at(4.4,.23,-1.5);
  yield 0.83516484;
  wf.box(0,0,0,2.65,14.2,1.55,C.blue);
  yield 0.84065934;
  for(const x of [-1.04,1.04]){yield 0.84065934;wf.box(x,14.2,0,.42,1.82,1.55,C.aqua);}
  yield 0.84615385;
  wf.box(0,15.72,0,2.5,.3,1.55,C.aqua);yield 0.85164835;
  wf.box(0,14.22,0,2.5,.25,1.55,C.aqua);
  yield 0.85714286;
  for(let i=0;i<36;i++){yield 0.85714286;wf.box(0,.28+i*.385,.8,2.55,.028,.035,'#88cce1');}
  yield 0.86263736;
  for(const x of [-1.3,0,1.3]){yield 0.86263736;wf.box(x,.05,.82,.048,14.1,.06,'#b4d4dc');}
  // Jin Mao's stepped silver crown.
  yield 0.86813187;
  for(let i=0;i<7;i++){yield 0.86813187;const w=2.6-i*.23;cb.box(8.2,.25+i*1.6,-.7,w,1.6,w*.75,'#97aebb');}
  yield 0.87362637;
  for(let i=0;i<40;i++){yield 0.87362637;const y=.45+i*.26,w=2.7-Math.floor((y-.25)/1.6)*.23;cb.box(8.2,y,.35,w,.036,.045,'#d1d9d5');}
  yield 0.87912088;
  cb.cylinder(8.2,11.5,-.7,.1,1.2,'#b2c4c6');
  // Remaining slender blue and warm stone riverfront towers.
  yield 0.88461538;
  for(const [x,z,w,d,h,color]of[[-8.9,-1.8,2,1.8,10.4,C.teal],[.4,3.3,1.9,1.5,7.2,C.teal],[4.4,3.8,2.4,1.7,5.4,'#bca889'],[8.7,3.7,1.65,1.5,6.8,C.blue]] as const){yield 0.88461538;
    cb.box(x,.24,z,w,h,d,color);cb.box(x,.24+h,z,w+.13,.11,d+.1,C.stone);
    for(let i=0;i<5;i++)cb.box(x-w*.42+i*w*.21,.45,z+d/2+.035,.07,h-.3,.055,'#a6dadb');
    for(let i=0;i<Math.floor(h/.5);i++)cb.box(x,.6+i*.5,z+d/2+.08,w-.15,.025,.035,'#b2cdd0');
  }
  yield 0.89010989;
  cb.finish();
  // Smaller pale city models on the near bank.
  yield 0.8956044;
  slab('Miniature south bank cream promenade',[[-31,84],[-23,81],[-15,84],[-8,88],[-5,92],[-8,97],[-21,95],[-30,98],[-34,93]],.19,.12,C.cream);
  yield 0.9010989;
  for(const [x,z,w,d,h]of[[-28,84,4.7,3.2,3.5],[-14,90,4,3,2.5],[-22,91,2.3,2.3,5.4]]){yield 0.9010989;
    b.box(x,.31,z,w,h,d,'#d7d1b7');b.box(x,h+.31,z,w+.25,.16,d+.25,C.cream);
    for(let i=0;i<Math.floor(w/.6);i++)for(let j=0;j<Math.floor(h/.7);j++)b.box(x-w/2+.42+i*.6,.75+j*.7,z+d/2+.06,.27,.37,.06,'#a0aaa0');
  }
  yield 0.90659341;
  for(const x of [-19,-17.7]){yield 0.90659341;b.box(x,.31,93,.46,8,.55,C.white);}
  yield 0.91208791;
  b.beam(V(-19,8.31,93),V(-17.7,8.31,93),.18,.25,C.white);
  yield 0.91758242;
  for(let i=0;i<4;i++){yield 0.91758242;
    b.box(-5,.31+i*1.05,95,2.6-i*.26,.85,2.6-i*.26,C.orange);b.box(-5,1.14+i*1.05,95,3.3-i*.25,.17,3.3-i*.25,C.yellow);
    for(const x of [-.65,0,.65])b.box(-5+x,.5+i*1.05,96.3-i*.13,.16,.42,.06,C.red);
  }
  // Reference vegetation is planted around the facilities, with deliberately clear approaches.
  yield 0.92307692;
  for(const [x,z,s]of[[-14,-1,1],[-12,9,.83],[22,4,1],[12,17,.9],[-29,21,.92],[-11,17,.8],[20,37,.92],[12,48,.86],[-28,36,.95]]){yield 0.92307692;palm(x,z,s);}
  yield 0.92857143;
  const canopyTransforms:{p:THREE.Vector3;s:THREE.Vector3;c:THREE.Color}[]=[];
  yield 0.93406593;
  for(const [x,z,s]of[[-22,52,1],[-18,55,.8],[18,65,1.1],[22,72,1.15],[-20,70,.9],[-30,82,.8],[-22,86,.9],[6,99,.8],[18,97,.85],[-4,112,.9],[-33,-17,1.3],[-23,-19,1.2],[-10,-23,1.2],[4,-23,1.1],[-28,3,.7],[-23,-7,1.2],[-19,-3,1.05],[-20,3,.95]]){yield 0.93406593;
    if(nearRoad(x,z,s*1.6)||distanceToTrack(x,z)<1.3+s*1.6||riverSamples.some(p=>Math.hypot(p.x-x,p.z-z)<4+s*1.6))continue;
    b.cylinder(x,.2,z,.16*s,2.1*s,'#a09065');
    for(let i=0;i<5;i++){const a=i*2.4;canopyTransforms.push({p:V(x+Math.cos(a)*.58*s,(2.7+(i%3)*.49)*s,z+Math.sin(a)*.58*s),s:V(1.1*s,1.45*s,1.1*s),c:new THREE.Color(i%2?'#87bc4e':'#6caa43')});}
  }
  yield 0.93956044;
  const trees=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshStandardMaterial({roughness:.95}),canopyTransforms.length);
  yield 0.94505495;
  canopyTransforms.forEach(({p,s,c},i)=>{trees.setMatrixAt(i,new THREE.Matrix4().compose(p,new THREE.Quaternion(),s));trees.setColorAt(i,c);});yield 0.95054945;
  trees.name='Waterfront carefully placed trees';yield 0.95604396;
  trees.castShadow=true;yield 0.96153846;
  trees.receiveShadow=true;yield 0.96703297;
  world.add(trees);
  yield 0.97252747;
  for(const [x,z]of[[-23,14],[-5,11],[11,10],[20,20],[22,36],[22,48],[33,66]]){yield 0.97252747;
    if(nearRoad(x,z,-.8))continue;b.cylinder(x,.3,z,.045,3.7,'#b9b39a');b.cylinder(x,4,z,.16,.3,C.cream);b.cylinder(x,4.3,z,.22,.08,C.yellow);
  }
  yield 0.97802198;
  for(const [x,z]of[[-25,19],[-23,18],[-22,19],[-18,13],[-16,13.5],[8,13],[9,13.5],[-22,96],[-21,96],[-20,96]]){yield 0.97802198;person(x,z,[C.pink,C.yellow,C.blue][Math.abs(Math.round(x))%3]);}
  yield 0.98351648;
  b.finish();
  function obstructsLandscape(x:number,z:number,padding=0){
    if(garden.obstructsLandscape(x,z,padding))return true;
    if(nearRoad(x,z,padding))return true;
    if(distanceToTrack(x,z)<1.5+padding)return true;
    if(x>-18-padding&&x<23+padding&&z>-19-padding&&z<11+padding)return true;
    if(x>-27-padding&&x<22+padding&&z>16-padding&&z<51+padding)return true;
    if(x>-39-padding&&x<26+padding&&z>65-padding&&z<112+padding)return true;
    return x>15-padding&&x<34+padding&&z>51-padding&&z<65+padding;
  }
  yield 0.98901099;
  markAnimated(...boats.map(boat => boat.group));
  yield 0.99450549;
  return {world,obstructsLandscape,update:(time:number)=>{
    for(const {group,x,z,phase,radius}of boats){const a=phase+time*.0002;group.position.set(x+Math.cos(a)*radius,0,z+Math.sin(a)*radius);group.rotation.y=-a;}
  }};
}
