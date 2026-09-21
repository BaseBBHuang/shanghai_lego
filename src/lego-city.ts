import { finishWork, buildSection } from './loading-work';
import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { CITY_LAYOUT, STATION_PLAZA_LOOP } from './layout';
import { prepareCityAcademies } from './city-academies';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={cream:'#fff0d2',white:'#f5f4e7',red:'#dc4330',roof:'#cf3625',blue:'#167dbb',navy:'#205689',aqua:'#90d1d7',yellow:'#f5d04d',orange:'#eeb342',green:'#70aa4a',grass:'#9dc352',gray:'#c6c5b4',road:'#bdbbad',asphalt:'#42474b',black:'#253039',pink:'#d67dbd'};
export const LEGO_CITY={
  ...CITY_LAYOUT,
  center:[-129,4,-57],coast:[-134,1,-50],driving:[-143,3,-89],rescue:[-188,5,-32],
} as const;

/** The city streets, coast-guard lagoon and driving schools beyond the orange gateway. */
export function createLegoCity() { return finishWork(prepareLegoCity()); }

export function* prepareLegoCity(){
  yield 0;
  const world=new THREE.Group();yield 0.00454545;
  world.name='LEGO City district';yield 0.00909091;
  world.position.set(...LEGO_CITY.origin);
  yield 0.01363636;
  world.rotation.y=LEGO_CITY.yaw;yield 0.01818182;
  world.scale.set(LEGO_CITY.scale,1,LEGO_CITY.scale);
  yield 0.02272727;
  const bricks=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
  yield 0.02727273;
  const updates:((time:number)=>void)[]=[];
  function mesh(name:string,geometry:THREE.BufferGeometry,color:string,x=0,y=0,z=0,parent=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.43}));
    const object=new THREE.Mesh(geometry,materials.get(color)!);object.name=name;object.position.set(x,y,z);object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;
  }
  function slab(name:string,points:number[][],y:number,h:number,color:string,parent=world,holes:number[][][]=[]){
    const shape=new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    for(const outline of holes){const hole=new THREE.Path();outline.forEach(([x,z],i)=>i?hole.lineTo(x,-z):hole.moveTo(x,-z));hole.closePath();shape.holes.push(hole);}
    const geometry=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});geometry.rotateX(-Math.PI/2);
    return mesh(name,geometry,color,0,y,0,parent);
  }
  function group(name:string,x:number,z:number,yaw=0){const g=new THREE.Group();g.name=name;g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);return g;}
  function label(name:string,text:string,w:number,h:number,x:number,y:number,z:number,parent=world,ink=C.navy,bg='transparent'){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.round(1024*h/w);const ctx=canvas.getContext('2d')!;
    if(bg!=='transparent'){ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);}
    ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${canvas.height*.75}px "PingFang SC", Arial, sans-serif`;ctx.fillText(text,512,canvas.height*.53,980);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide,toneMapped:false}));panel.name=name;panel.position.set(x,y,z);parent.add(panel);return panel;
  }
  function ribbon(name:string,curve:THREE.Curve<THREE.Vector3>,width:number,y:number,color:string,parent=world,segments=200){
    const points:number[][]=[];
    for(const side of [-1,1])for(let i=0;i<=segments;i++){const u=side<0?i/segments:1-i/segments,p=curve.getPointAt(u),t=curve.getTangentAt(u);points.push([p.x+t.z*width/2*side,p.z-t.x*width/2*side]);}
    return slab(name,points,y,.045,color,parent);
  }
  function person(b:Bricks,x:number,y:number,z:number,shirt:string,yaw=0){
    b.visitor(x, y, z, shirt, yaw);
  }
  function fountainFigure(b:Bricks,x:number,y:number,z:number,shirt:string){
    const p=b.at(x,y,z,0,.55);for(const dx of [-.34,.34])p.box(dx,0,0,.58,1.15,.75,C.navy);
    p.box(0,1.15,0,1.4,1.3,.85,shirt);p.cylinder(0,2.45,0,.5,.85,C.yellow);
    for(const dx of [-.9,.9])p.box(dx,1.25,.1,.4,1,.48,shirt);
  }
  function window(b:Bricks,x:number,y:number,z:number,w=1.8,h=2.25){
    b.box(x,y,z,w+.3,h+.3,.18,C.white);b.box(x,y+.14,z+.105,w,h,.045,'#80b6c5');
    b.box(x,y+.14,z+.14,.1,h,.035,C.white);b.box(x,y+h*.55,z+.14,w,.1,.04,C.white);
  }
  function shelter(x:number,z:number,yaw=0){
    const b=bricks.at(x,.3,z,yaw);for(const dx of [-1.9,1.9])for(const dz of [-.85,.85])b.box(dx,0,dz,.13,2.45,.13,C.white);
    b.box(0,2.45,0,4.4,.16,2.2,C.white);b.box(0,2.61,0,4,.07,1.9,'#666e73');b.box(0,.2,.45,3.7,.5,.6,C.gray);
  }
  function lamp(x:number,z:number){bricks.cylinder(x,.28,z,.1,5.1,C.white);mesh('City globe lamp',new THREE.SphereGeometry(.33,10,8),'#fff7c7',x,5.65,z);}
  yield 0.03181818;
  const foliage:{matrix:THREE.Matrix4;color:string}[]=[];
  function tree(x:number,z:number,s=1,conifer=false,y=.2){
    bricks.at(x,y,z,0,s).cylinder(0,0,0,.17,2.65,'#a59564');
    if(conifer){
      for(let i=0;i<5;i++)for(let j=0;j<5;j++){
        const a=j*Math.PI*2/5+i*.7,r=(1.05-i*.17)*s;
        foliage.push({matrix:new THREE.Matrix4().compose(V(x+Math.cos(a)*r*.5,y+(2.3+i*.65)*s,z+Math.sin(a)*r*.5),new THREE.Quaternion(),V(r,r*1.15,r)),color:i%2?'#8cbd50':'#71a943'});
      }
    }
    else for(const [dx,dy,dz,r]of[[0,3.8,0,1.85],[-.8,3.7,.3,1.2],[.8,4.1,0,1.2],[.1,5,-.1,1.2]])foliage.push({matrix:new THREE.Matrix4().compose(V(x+dx*s,y+dy*s,z+dz*s),new THREE.Quaternion(),V(r*s,r*s*1.12,r*s)),color:dy>4?'#8cbd50':'#71a943'});
  }
  function hydrant(x:number,z:number){const b=bricks.at(x,.3,z);b.cylinder(0,0,0,.32,1.35,C.red);b.cylinder(0,1.35,0,.42,.22,C.red);b.box(0,.65,0,1.2,.4,.35,C.red);}
  function car(name:string,color:string,parent:THREE.Group,scale=1,fire=false){
    const g=new THREE.Group();g.name=name;g.scale.setScalar(scale);parent.add(g);const b=new Bricks(g);
    b.box(0,.3,0,1.8,.35,3.1,C.black);b.box(0,.65,0,1.95,.65,3.25,color);b.box(0,1.3,1,1.9,.25,1.2,color);
    b.box(0,1.32,-.4,1.8,.62,.24,color);b.box(0,1.3,-1.3,1.9,.3,.5,color);
    for(const x of [-.99,.99])for(const z of [-.95,1.05]){const tyre=mesh('City vehicle wheel',new THREE.CylinderGeometry(.37,.37,.22,12),C.black,x,.47,z,g);tyre.rotation.z=Math.PI/2;const hub=mesh('City wheel hub',new THREE.CylinderGeometry(.18,.18,.235,12),C.gray,x,.47,z,g);hub.rotation.z=Math.PI/2;}
    b.box(0,.92,1.65,1.7,.22,.09,C.white);b.box(0,1.2,.7,1.6,.75,.08,C.aqua);
    b.visitor(0,.85,-.35,C.blue,0,'seated');
    if(fire){b.box(0,1.9,-.25,1.65,.2,2.3,C.white);for(const x of [-.7,.7])b.box(x,2.1,-.25,.12,.17,2.8,C.gray);for(let i=0;i<7;i++)b.box(0,2.12,-1.4+i*.4,1.4,.12,.11,C.gray);b.box(0,2.18,1.1,1.4,.25,.4,C.blue);}
    b.finish();return g;
  }

  yield 0.03636364;
  const lagoon=[[-45,-29],[-27,-29],[-17,-22],[-8,-24],[2,-31],[13,-28],[18,-18],[17,-4],[18,12],[19,30],[10,36],[-31,36],[-45,29],[-49,12],[-49,-13]];

  // A compact city block encloses the water and practice roads, with a forest on the west.
  yield 0.04090909;
  slab('City district lawn',[[-94,-83],[57,-85],[100,-65],[100,0],[86,41],[58,44],[45,36],[14,39],[-10,48],[-53,50],[-88,30],[-98,-7]],-.08,.18,C.grass);
  yield 0.04545455;
  slab('City pedestrian precinct',[[-88,-73],[-50,-77],[55,-76],[94,-55],[93,-7],[80,35],[55,38],[49,19],[26,26],[12,33],[5,40],[-34,47],[-82,30],[-90,-3]],.11,.16,C.cream,world,[lagoon]);
  yield 0.05;
  const [plazaJoinX,plazaJoinZ]=STATION_PLAZA_LOOP.points[0];
  yield 0.05454545;
  const boulevard=new THREE.CatmullRomCurve3([V(-63,0,35),V(-58,0,19),V(-57,0,-10),V(-51.5,0,-24),V(-43,0,-34),V(-21,0,-34),V(9,0,-35),V(23,0,-43),V(40,0,-46),V(plazaJoinX,0,plazaJoinZ)]);
  yield 0.05909091;
  ribbon('City broad boulevard',boulevard,9.3,.285,C.road);
  yield 0.06363636;
  const southRoad=new THREE.CatmullRomCurve3([V(-63,0,35),V(-50,0,42),V(-26,0,44),V(-12,0,44),V(-4,0,43)],false,'catmullrom',.15);
  yield 0.06818182;
  ribbon('Coast guard south boulevard',southRoad,9.3,.285,C.road);
  yield 0.07272727;
  for(const curve of [boulevard,southRoad]){yield 0.07272727;const n=Math.ceil(curve.getLength()/2.5);for(let i=0;i<n;i++){const a=curve.getPointAt(i/n),b=curve.getPointAt(Math.min(1,(i+.42)/n));a.y=b.y=.342;bricks.beam(a,b,.035,.1,C.white);}}

  // Chamfered lagoon, two branching orange jetties and the three-strip boarding roof.

  yield 0.07727273;
  slab('Coast guard lagoon coping',lagoon.map(([x,z])=>[x*1.025,z*1.025]),.27,.15,C.white,world,[lagoon]);
  yield 0.08181818;
  const water=slab('Coast guard academy lagoon',lagoon,.29,.035,'#21b9ec');
  yield 0.08636364;
  water.material=new THREE.MeshPhysicalMaterial({color:'#21b9ec',roughness:.55,clearcoat:.16});
  // Clip the illustrated ripples to the lagoon outline, including its inset north bank.
  function inLagoon(x:number,z:number){
    let inside=false;
    for(let i=0,j=lagoon.length-1;i<lagoon.length;j=i++){
      const [ax,az]=lagoon[i],[bx,bz]=lagoon[j];
      if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
    }
    return inside;
  }
  yield 0.09090909;
  const rippleMaterial=new THREE.LineBasicMaterial({color:'#8cdef3',transparent:true,opacity:.22,depthWrite:false});
  yield 0.09545455;
  for(let row=0;row<17;row++){yield 0.09545455;
    const points:THREE.Vector3[]=[];
    for(let i=0;i<210;i++){
      const x=-48+i*.33,z=-28+row*4+Math.sin(x*.21+row*1.7)*1.4;
      const nx=x+.33,nz=-28+row*4+Math.sin(nx*.21+row*1.7)*1.4;
      if(inLagoon(x,z)&&inLagoon(nx,nz))points.push(V(x,.334,z),V(nx,.334,nz));
    }
    const ripple=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points),rippleMaterial);
    ripple.name='Lagoon winding surface ripple';world.add(ripple);
  }
  // The eastern inlet meets the river north of the restaurant; the road stays south of it.
  yield 0.1;
  const channel=new THREE.CatmullRomCurve3([V(8,0,33),V(10,0,39),V(10,0,45),V(9,0,49)]);
  yield 0.10454545;
  const channelHeight=(u:number)=>.325-.14*THREE.MathUtils.smoothstep(u,.6,1);
  function channelSurface(name:string,width:number,offset:number,color:string){
    const vertices:number[]=[],indices:number[]=[];
    for(let i=0;i<=100;i++){
      const u=i/100,p=channel.getPointAt(u),t=channel.getTangentAt(u);
      for(const side of [-1,1])vertices.push(p.x+t.z*width/2*side,channelHeight(u)+offset,p.z-t.x*width/2*side);
      if(i<100)indices.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    const surface=mesh(name,geometry,color);surface.material.side=THREE.DoubleSide;return surface;
  }
  yield 0.10909091;
  channelSurface('City connecting riverbank',11,-.07,C.green);
  yield 0.11363636;
  const channelWater=channelSurface('City lagoon outlet',9,0,'#33b6de');yield 0.11818182;
  channelWater.material=water.material;
  // Low transverse steps and white ripples mark the small cascade in the map.
  yield 0.12272727;
  for(let row=0;row<3;row++){yield 0.12272727;
    const u=.68+row*.055,p=channel.getPointAt(u),t=channel.getTangentAt(u),n=V(t.z,0,-t.x);
    const a=p.clone().addScaledVector(n,-3.8),b=p.clone().addScaledVector(n,3.8);a.y=b.y=channelHeight(u)+.035;
    bricks.beam(a,b,.085,.25,C.white);
    for(let i=0;i<12;i++){const q=p.clone().addScaledVector(n,-3.65+i*.66).addScaledVector(t,.55);const foam=mesh('City cascade foam',new THREE.SphereGeometry(.23,8,6),'#daf8f4',q.x,channelHeight(u)+.02,q.z);foam.scale.set(1,.2,1.7);foam.castShadow=false;}
  }
  // Convert existing road anchors to the district's rotated local coordinates.
  yield 0.12727273;
  const roadAnchor=(x:number,z:number)=>V((LEGO_CITY.origin[2]-z)/LEGO_CITY.scale,.31,(x-LEGO_CITY.origin[0])/LEGO_CITY.scale);
  yield 0.13181818;
  const link=new THREE.CatmullRomCurve3([roadAnchor(-106.02,-55.56),roadAnchor(-101,-54),roadAnchor(-99,-53)],false,'catmullrom',.12);
  yield 0.13636364;
  const linkVertices:number[]=[],linkIndices:number[]=[];
  yield 0.14090909;
  for(let i=0;i<=80;i++){yield 0.14090909;
    const u=i/80,p=link.getPointAt(u),t=link.getTangentAt(u),n=V(t.z,0,-t.x).normalize();
    for(const side of [-1,1]){const q=p.clone().addScaledVector(n,4/LEGO_CITY.scale*side);linkVertices.push(q.x,q.y,q.z);}
    if(i<80)linkIndices.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);
    if(i<80){const q=link.getPointAt((i+1)/80),tn=link.getTangentAt((i+1)/80),nn=V(tn.z,0,-tn.x).normalize();for(const side of [-1,1]){
      const a=p.clone().addScaledVector(n,4.15/LEGO_CITY.scale*side),b=q.clone().addScaledVector(nn,4.15/LEGO_CITY.scale*side);bricks.beam(a,b,.18,.34,C.white);
    }}
    if(i%5===0&&i<79){const a=p.clone(),b=link.getPointAt((i+2)/80);a.y+=.018;b.y+=.018;bricks.beam(a,b,.035,.1,C.white);}
  }
  yield 0.14545455;
  const linkGeometry=new THREE.BufferGeometry();yield 0.15;
  linkGeometry.setAttribute('position',new THREE.Float32BufferAttribute(linkVertices,3));yield 0.15454545;
  linkGeometry.setIndex(linkIndices);yield 0.15909091;
  linkGeometry.computeVertexNormals();
  yield 0.16363636;
  const bridge=mesh('City gateway connecting road',linkGeometry,C.road);yield 0.16818182;
  bridge.material.side=THREE.DoubleSide;yield 0.17272727;
  bridge.userData.width=8;
  yield 0.17727273;
  bridge.userData.centerline=Array.from({length:81},(_,i)=>link.getPointAt(i/80).toArray());
  yield 0.18181818;
  const coast=group('Coast guard academy station',-17,6);
  yield 0.18636364;
  const b=new Bricks(coast);yield 0.19090909;
  b.box(0,.4,0,29,.3,11.8,C.orange);
  yield 0.19545455;
  for(const x of [-13.4,-4.5,4.5,13.4]){yield 0.19545455;for(const z of [-5.1,5.1])b.box(x,.7,z,.28,5.1,.28,C.orange);}
  yield 0.2;
  for(let i=0;i<3;i++){yield 0.2;
    const z=(i-1)*3.9,y=5.9+(i===1?.35:0),width=i===1?31:28;
    b.box(0,y,z,width,.23,3.7,C.orange);
    b.box(0,y+.23,z,width-.55,.1,3.12,'#edf3d8');
    for(const side of [-1,1]){
      b.box(0,y+.23,z+side*1.74,width,.26,.18,'#f7b428');
      b.box(side*(width/2-.1),y+.23,z,.2,.26,3.6,'#f7b428');
    }
    b.box(0,y-.17,z+1.8,width,.14,.12,C.blue);
  }
  yield 0.20454545;
  for(const z of [-3.9,3.9]){yield 0.20454545;b.box(0,.75,z,20,.15,.18,C.blue);for(let i=0;i<12;i++)b.box(-9+i*1.65,.9,z,.08,1,.08,C.blue);b.box(0,1.9,z,20,.08,.08,C.blue);}
  yield 0.20909091;
  label('Coast guard academy sign','海岸警卫学院',14,1.15,0,4.45,4.3,coast,C.navy,C.white);yield 0.21363636;
  b.finish();
  yield 0.21818182;
  const jetties=[
    {name:'Northern branching training jetty',points:[[-39,-20],[-37,-20],[-37,-12],[-34,-9],[-27,-9],[-23,-14],[-23,-19],[-25,-21],[-25,-24],[-23,-25],[-21,-23],[-21,-19],[-20,-14],[-16,-11],[-15,-7],[-8,-7],[-5,-9],[-5,-18],[-3,-18],[-3,-9],[-1,-6],[-1,-3],[-4,-2],[-7,-4],[-30,-4],[-31,0],[-35,2],[-38,0],[-39,-5]],trees:[[-35,-6],[-20,-7],[-4,-6]]},
    {name:'Southern branching training jetty',points:[[-37,17],[-33,16],[-31,19],[-10,19],[-5,16],[-2,17],[0,21],[0,29],[4,33],[3,35],[-2,32],[-4,25],[-8,23],[-12,24],[-14,29],[-19,30],[-25,26],[-30,26],[-30,31],[-33,33],[-33,35],[-35,35],[-36,32],[-38,30],[-39,21]],trees:[[-34,22],[-21,22],[-5,20]]},
  ];
  yield 0.22272727;
  for(const jetty of jetties){yield 0.22272727;
    slab(jetty.name,jetty.points,.35,.5,'#f3b446');
    jetty.trees.forEach(([x,z])=>tree(x,z,.9,true,.85));
    for(let i=0;i<jetty.points.length;i+=3){const [x,z]=jetty.points[i];bricks.cylinder(x,.05,z,.15,.55,'#bb8e38');}
  }
  yield 0.22727273;
  for(const [x,z]of[[-23,-23],[-18,33]]){yield 0.22727273;
    slab('Lagoon tree island',[[x-1.8,z-1.8],[x+1.4,z-2],[x+2,z],[x+1.4,z+2],[x-1.5,z+2],[x-2,z]],.35,.45,C.orange);
    tree(x,z,.9,false,.8);
  }
  yield 0.23181818;
  for(const z of [-1,15]){yield 0.23181818;bricks.box(-7,.55,z,2,.17,8,C.white);}
  yield 0.23636364;
  bricks.box(-41,.34,6,14,.13,2.4,C.white);
  yield 0.24090909;
  const hut=group('Coast guard red boathouse',-20,-27);yield 0.24545455;
  const hb=new Bricks(hut);
  yield 0.25;
  hb.box(0,.36,0,10.5,3.9,5.6,C.red);
  yield 0.25454545;
  const boathouseRoof=mesh('Boathouse sloped charcoal roof',new THREE.BoxGeometry(11.6,.35,7), '#484546',0,4.9,0,hut);yield 0.25909091;
  boathouseRoof.rotation.x=.15;
  yield 0.26363636;
  hb.box(0,5.05,0,1.8,.7,.7,C.gray);yield 0.26818182;
  for(const x of [-4.8,0,4.8]){yield 0.26818182;hb.box(x,5,0,.22,1,.22,C.red);}
  yield 0.27272727;
  for(let i=0;i<14;i++){yield 0.27272727;hb.box(-3.5+i*.52,.4,2.34,.27,.45,.1,i%2?C.white:C.black);yield 0.27727273;
  }hb.finish();
  // Lighthouse and three distinct maritime training structures on the east quay.
  yield 0.28181818;
  slab('Marine training peninsula',[[8,-31],[17,-29],[19,-19],[18,0],[19,19],[10,22],[5,10],[8,0],[4,-7]],.24,.28,C.white);
  yield 0.28636364;
  slab('Marine training blue apron',[[9,-29],[15,-27],[17,-18],[16,0],[17,17],[11,19],[8,10],[11,0],[7,-7]],.52,.04,'#a1d9e9');
  yield 0.29090909;
  const lighthouse=group('Coast guard red white lighthouse',6,5),lb=new Bricks(lighthouse);
  yield 0.29545455;
  lb.cylinder(0,.28,0,1.55,.18,C.white);
  yield 0.3;
  for(let row=0;row<5;row++){yield 0.3;lb.cylinder(0,.45+row*1.1,0,1.15,1.1,row%2?C.white:C.red);}
  yield 0.30454545;
  lb.cylinder(0,5.95,0,1.35,.25,C.white);yield 0.30909091;
  lb.cylinder(0,6.2,0,.8,1.15,C.yellow);yield 0.31363636;
  lb.cylinder(0,7.35,0,1.15,.23,C.white);yield 0.31818182;
  lb.cylinder(0,7.58,0,.12,1,C.white);yield 0.32272727;
  lb.finish();
  yield 0.32727273;
  const tower=group('Coast guard lookout and slide',12,-21);yield 0.33181818;
  const tb=new Bricks(tower);
  yield 0.33636364;
  for(const x of [-2,2]){yield 0.33636364;for(const z of [-1.8,1.8])tb.box(x,.56,z,.22,4.7,.22,C.navy);}
  yield 0.34090909;
  tb.box(0,5.15,0,5,.25,4.6,C.white);yield 0.34545455;
  tb.box(0,5.4,0,3.6,2.3,3.4,C.white);
  yield 0.35;
  for(const x of [-1.4,0,1.4]){yield 0.35;tb.box(x,5.75,1.75,1.1,1.3,.08,C.aqua);}
  yield 0.35454545;
  tb.box(0,7.7,0,4.3,.23,4,C.blue);yield 0.35909091;
  tb.cylinder(0,7.93,0,.11,1.4,C.gray);yield 0.36363636;
  tb.box(.6,8.75,0,1.2,.5,.08,C.yellow);
  yield 0.36818182;
  for(const x of [-2.3,2.3]){yield 0.36818182;for(const z of [-2.1,2.1]){tb.box(x,5.4,z,.12,1.3,.12,C.white);tb.cylinder(x,6.7,z,.16,.16,C.yellow);}}
  yield 0.37272727;
  for(const z of [-2.1,2.1]){yield 0.37272727;tb.box(0,6.55,z,4.6,.12,.12,C.white);}
  yield 0.37727273;
  const helipad=mesh('Lookout roof roundel',new THREE.RingGeometry(.8,1.15,32),C.white,0,7.95,0,tower);yield 0.38181818;
  helipad.rotation.x=-Math.PI/2;
  yield 0.38636364;
  const upperSlide=new THREE.CatmullRomCurve3([V(-1,8,-1),V(-2.7,8.3,-2),V(-3,7,-.5),V(-2,6.5,0)]);
  yield 0.39090909;
  mesh('Lookout upper blue tube',new THREE.TubeGeometry(upperSlide,20,.38,10,false),C.blue,0,0,0,tower);
  yield 0.39545455;
  for(let i=0;i<8;i++){yield 0.39545455;tb.box(-2.6,.7+i*.55,-2.7+i*.56,1.25,.18,.8,C.gray);}
  yield 0.4;
  const slideCurve=new THREE.CatmullRomCurve3([V(2.1,5.3,0),V(3.5,4.5,1),V(3.9,2,3.3),V(2,1,4.6)]);
  yield 0.40454545;
  mesh('Blue coast guard slide',new THREE.TubeGeometry(slideCurve,24,.5,12,false),C.blue,0,0,0,tower);
  yield 0.40909091;
  tb.beam(V(-2,6,0),V(-4.3,6.6,1.2),.4,.4,C.yellow);yield 0.41363636;
  tb.finish();
  function trainingBoat(x:number,z:number){
    const g=group('Coast guard training ship',x,z);const p=new Bricks(g);
    slab('Training ship white hull',[[-2.8,-4],[2.8,-4],[3,2.5],[0,5],[-3,2.5]],.65,1.1,C.white,g);
    slab('Training ship blue hull stripe',[[-2.85,-4],[2.85,-4],[3.05,2.5],[0,5],[-3.05,2.5]],1.25,.25,C.blue,g);
    p.box(0,1.75,-.8,4.8,.22,5.3,C.white);p.box(0,1.97,-1,3.2,2.3,2.6,C.white);p.box(0,2.5,.34,2.8,1.15,.08,C.aqua);p.box(0,4.27,-1,3.7,.2,3.1,C.blue);
    for(const side of [-1,1]){p.box(side*2.5,1.9,-2,.1,1.1,3,C.white);}
    p.box(1.7,2,-2.4,.3,4.5,.3,C.red);p.beam(V(1.7,6.5,-2.4),V(-1.8,6.5,1),.25,.25,C.gray);p.box(-1.8,4.6,1,.1,1.9,.1,C.gray);
    const pipe=new THREE.CatmullRomCurve3([V(2,3.3,1),V(4,2.8,2),V(3.5,1,3.5)]);mesh('Yellow rescue ship tube',new THREE.TubeGeometry(pipe,16,.4,10,false),C.yellow,0,0,0,g);p.finish();
  }
  yield 0.41818182;
  trainingBoat(13,1);
  yield 0.42272727;
  const rescueDeck=bricks.at(13,0,1);
  yield 0.42727273;
  for(const x of [-2.5,2.5]){yield 0.42727273;for(const z of [0,3])rescueDeck.box(x,1.8,z,.13,2.7,.13,C.white);}
  yield 0.43181818;
  rescueDeck.box(0,4.5,1.5,5.8,.18,4.5,C.white);
  yield 0.43636364;
  const pump=group('Yellow coast guard pump house',13,15);yield 0.44090909;
  const pb=new Bricks(pump);
  yield 0.44545455;
  pb.box(0,.56,0,4.5,4,4.5,C.white);yield 0.45;
  pb.box(0,4.56,0,5,.3,4.8,C.yellow);yield 0.45454545;
  for(const x of [-1.3,1.3]){yield 0.45454545;pb.box(x,1,2.3,.65,3.4,.1,C.blue);}
  yield 0.45909091;
  for(const x of [-1.2,1.2]){yield 0.45909091;pb.cylinder(x,4.86,0,.45,1.15,C.gray);}
  yield 0.46363636;
  for(const side of [-1,1]){yield 0.46363636;const curve=new THREE.CatmullRomCurve3([V(side*1.2,3.8,2.3),V(side*1.5,2.2,3),V(side*2.4,1,4)]);mesh('Yellow pump tube',new THREE.TubeGeometry(curve,12,.38,10,false),C.yellow,0,0,0,pump);}yield 0.46818182;
  pb.finish();

  // Four training boats occupy the open water around the branching jetties.
  yield 0.47272727;
  const boatMoorings=[[-39,-23,.65],[-8,-21,-.25],[-31,33,2.5],[5,29,-1.1]];
  yield 0.47727273;
  const boats:THREE.Group[]=[];
  yield 0.48181818;
  for(let i=0;i<4;i++){yield 0.48181818;
    const g=group('City lagoon motorboat',0,0);boats.push(g);const p=new Bricks(g),color=i===0||i===3?C.red:C.yellow;
    slab('City motorboat hull',[[-1.25,-1.8],[1.25,-1.8],[1.5,.7],[.8,2],[0,2.6],[-.8,2],[-1.5,.7]],0,.42,C.white,g);
    slab('City motorboat colored deck',[[-1.2,-1.7],[1.2,-1.7],[1.42,.7],[0,2.45],[-1.42,.7]],.42,.4,color,g);
    p.box(0,.82,-.35,1.8,.18,1.4,C.navy);for(const x of [-.47,.47])person(p,x,.84,-.35,x>0?C.blue:C.red);p.box(0,.84,.75,1.8,.65,.07,C.aqua);p.finish();
  }
  yield 0.48636364;
  updates.push(time=>boats.forEach((boat,i)=>{const [x,z,yaw]=boatMoorings[i];boat.position.set(x+Math.sin(time*.0003+i)*.25,.34+Math.sin(time*.002+i)*.025,z+Math.cos(time*.0003+i)*.2);boat.rotation.y=yaw+Math.sin(time*.0004+i)*.04;}));

  // Driving school: a rounded rectangular loop, cross streets and a real roundabout.
  yield 0.49090909;
  const driving=group('LEGO City driving school',35,0);yield 0.49545455;
  const d=new Bricks(driving);
  yield 0.5;
  slab('Driving school green island',[[-17,-30],[10,-31],[17,-25],[18,24],[12,32],[-13,31],[-19,23],[-18,-22]],.29,.2,C.grass,driving);
  yield 0.50454545;
  const loop=new THREE.CatmullRomCurve3([V(-13,0,-25),V(8,0,-25),V(12,0,-21),V(12,0,24),V(7,0,27),V(-12,0,25),V(-14,0,18),V(-14,0,-20)],true,'catmullrom',.12);
  yield 0.50909091;
  ribbon('Driving school outer road',loop,4.2,.5,C.asphalt,driving);
  yield 0.51363636;
  const streets=[new THREE.CatmullRomCurve3([V(-13,0,-6),V(0,0,-6),V(12,0,-6)]),new THREE.CatmullRomCurve3([V(-13,0,11),V(0,0,11),V(12,0,11)]),new THREE.CatmullRomCurve3([V(-5,0,-25),V(-5,0,-18),V(2,0,-15),V(3,0,-6)]),new THREE.CatmullRomCurve3([V(3,0,-6),V(2,0,0),V(0,0,6)]),new THREE.CatmullRomCurve3([V(0,0,16),V(0,0,27)])];
  yield 0.51818182;
  streets.forEach(curve=>ribbon('Driving school cross street',curve,4.2,.501,C.asphalt,driving));
  yield 0.52272727;
  mesh('Driving school roundabout',new THREE.CylinderGeometry(6.1,6.1,.07,64),C.asphalt,0,.56,11,driving);yield 0.52727273;
  mesh('Driving school roundabout grass',new THREE.CylinderGeometry(3,3,.1,48),C.grass,0,.66,11,driving);
  yield 0.53181818;
  for(const curve of [loop,...streets]){yield 0.53181818;const n=Math.ceil(curve.getLength()/.95);for(let i=0;i<n;i++){const a=curve.getPointAt(i/n);if(Math.hypot(a.x,a.z-11)<6.3)continue;const b=curve.getPointAt(Math.min(1,(i+.43)/n));a.y=b.y=.565;d.beam(a,b,.025,.07,'#e7d68d');}}
  yield 0.53636364;
  for(let i=0;i<32;i++){yield 0.53636364;const a=i*Math.PI/16,b=a+.12;d.beam(V(Math.sin(a)*4.55,.605,11+Math.cos(a)*4.55),V(Math.sin(b)*4.55,.605,11+Math.cos(b)*4.55),.02,.065,C.yellow);}
  yield 0.54090909;
  for(const [x,z,yaw]of[[12,-13,0],[-14,-10,0],[12,19,0],[-7,-6,Math.PI/2]]){yield 0.54090909;const p=d.at(x,.57,z,yaw);for(let i=0;i<6;i++)p.box(0,.01,(i-2.5)*.45,3.8,.025,.22,C.white);}
  yield 0.54545455;
  for(const [x,z]of[[-10,-16],[7,-20],[-8,1],[7,2],[-7,21],[7,20]]){yield 0.54545455;d.box(x,.56,z,5.5,.02,6.8,'#b4cf68');}
  function trafficSign(x:number,z:number,type:'stop'|'yield'|'turn'){
    d.cylinder(x,.58,z,.055,2.1,C.gray);
    if(type==='stop'){const panel=mesh('STOP sign',new THREE.CylinderGeometry(.58,.58,.08,8),C.red,x,2.75,z,driving);panel.rotation.x=Math.PI/2;label('Stop sign lettering','STOP',.9,.37,x,2.75,z+.06,driving,C.white);}
    else if(type==='yield'){const shape=new THREE.Shape();shape.moveTo(-.65,.5);shape.lineTo(.65,.5);shape.lineTo(0,-.65);shape.closePath();mesh('Give way triangle',new THREE.ShapeGeometry(shape),C.red,x,2.75,z,driving);const face=mesh('Give way white inset',new THREE.ShapeGeometry(shape),C.white,x,2.76,z+.02,driving);face.scale.setScalar(.73);}
    else{mesh('Blue direction sign',new THREE.CircleGeometry(.5,20),C.blue,x,2.75,z,driving);label('Direction arrow','↱',.7,.7,x,2.75,z+.03,driving,C.white);}
  }
  yield 0.55;
  trafficSign(-2,-9,'stop');yield 0.55454545;
  trafficSign(0,11,'yield');yield 0.55909091;
  trafficSign(8,6,'turn');yield 0.56363636;
  trafficSign(-15,17,'turn');yield 0.56818182;
  trafficSign(11,-24,'yield');
  yield 0.57272727;
  for(const [x,z]of[[-3,-7],[15,10],[-10,8],[15,-13]]){yield 0.57272727;d.cylinder(x,.56,z,.06,2.2,C.gray);d.box(x,2.15,z,.35,.9,.25,C.black);for(let i=0;i<3;i++)mesh('Traffic signal',new THREE.CircleGeometry(.09,8),[C.red,C.yellow,C.green][i],x,2.9-i*.25,z+.14,driving);}
  yield 0.57727273;
  d.finish();
  yield 0.58181818;
  const cars:THREE.Group[]=[];yield 0.58636364;
  for(let i=0;i<5;i++){yield 0.58636364;cars.push(car('Driving school moving car',[C.red,C.yellow,C.blue,C.white,C.yellow][i],driving,.88));}
  yield 0.59090909;
  updates.push(time=>cars.forEach((g,i)=>{const u=(time*.000021+i/5)%1,p=loop.getPointAt(u),t=loop.getTangentAt(u);g.position.set(p.x,.59,p.z);g.rotation.y=Math.atan2(t.x,t.z);}));
  yield 0.59545455;
  for(const [x,z]of[[25,-17],[43,-20],[26,1],[42,2],[26,22],[42,20]]){yield 0.59545455;tree(x,z,.8,false,.51);}

  // Rescue Academy: open yard, four real garage openings, and colourful drill facades.
  yield 0.6;
  const rescue=group('Rescue Academy',-31,-52);yield 0.60454545;
  const f=new Bricks(rescue);
  yield 0.60909091;
  f.box(0,.27,0,27,.25,23,C.gray);yield 0.61363636;
  f.box(0,.52,-.5,25,.06,20,C.asphalt);
  yield 0.61818182;
  for(const x of [-13,13]){yield 0.61818182;f.box(x,.52,0,.6,5.5,23,C.red);f.box(x,6.02,0,.8,.22,23.3,C.white);}
  yield 0.62272727;
  f.box(0,.52,-11.2,26,6,.6,C.red);
  yield 0.62727273;
  for(let i=0;i<4;i++){yield 0.62727273;
    const x=-13+i*6.5;f.box(x,.54,11.1,.55,4.35,.6,C.white);f.box(x+3.25,.54,11.1,5.7,.12,.6,C.gray);f.box(x+3.25,4.66,11.1,5.9,1.3,.65,C.red);f.box(x+3.25,4.36,11.46,5.7,.3,.14,C.green);
    f.box(x+3.25,.59,0,.1,.025,19,'#a6a9a8');
    const fireEngine=car('Rescue Academy fire engine',C.red,rescue,1.05,true);fireEngine.position.set(x+3.25,.6,-3+(i%2)*5);fireEngine.rotation.y=Math.PI;
  }
  yield 0.63181818;
  f.box(13,.54,11.1,.55,5.4,.6,C.white);yield 0.63636364;
  f.box(0,5.96,11.1,27,.23,1,C.white);
  yield 0.64090909;
  for(let i=0;i<9;i++){yield 0.64090909;
    const x=-11.4+i*2.85;f.box(x,1.1,-10.81,2.7,3.8,.18,[C.blue,C.yellow,C.orange,C.aqua][i%4]);
    window(f,x,2.2,-10.66,1.25,1.65);f.box(x,4.9,-10.8,2.75,.45,.3,[C.red,C.yellow,C.blue][i%3]);
  }
  yield 0.64545455;
  f.box(-12.2,.55,9.8,1.4,8.8,2,C.red);yield 0.65;
  f.box(-11.8,9.35,9.8,2.4,.25,2.4,C.white);
  yield 0.65454545;
  for(let i=0;i<7;i++){yield 0.65454545;f.box(-11.8,1+i*1.15,10.86,1.9,.45,.1,C.white);}
  yield 0.65909091;
  label('Rescue academy fascia','RESCUE ACADEMY',17,1.05,1,5.25,11.5,rescue,C.white);yield 0.66363636;
  f.finish();
  yield 0.66818182;
  hydrant(-38,-33);yield 0.67272727;
  hydrant(-19,-34);

  // White stepped police station with deep blue trim and green window panes.
  yield 0.67727273;
  const police=group('LEGO City police station',0,-52,-Math.PI/2);yield 0.68181818;
  const p=new Bricks(police);
  yield 0.68636364;
  p.box(0,.3,0,17.5,6.8,14.5,C.white);yield 0.69090909;
  p.box(0,.3,5.9,5.7,9.8,3.6,C.white);
  yield 0.69545455;
  p.box(0,7.1,-.5,18,.25,14,C.blue);yield 0.7;
  p.box(0,7.35,-.5,17.5,.15,13.5,C.white);
  yield 0.70454545;
  p.box(0,10.1,5.9,6.1,.25,4,C.blue);yield 0.70909091;
  p.box(0,10.35,5.9,5.7,.15,3.6,C.white);
  yield 0.71363636;
  for(const x of [-8.6,8.6,-2.7,2.7]){yield 0.71363636;p.box(x,.35,7.3,.26,6.7,.16,C.blue);}
  yield 0.71818182;
  for(const x of [-6.7,-4.3,4.3,6.7]){yield 0.71818182;for(const y of [1.1,3.8]){window(p,x,y,7.32,1.65,2);p.box(x,y+.25,7.48,.6,1.6,.03,'#76bb52');}}
  yield 0.72272727;
  p.box(0,.31,7.76,3,3.1,.12,C.blue);yield 0.72727273;
  for(const x of [-.75,.75]){yield 0.72727273;p.box(x,.6,7.84,1.1,2.4,.035,C.aqua);}
  yield 0.73181818;
  for(const x of [-1.8,0,1.8]){yield 0.73181818;p.box(x,4.1,7.78,1.3,1.8,.15,C.blue);p.box(x,4.3,7.87,.95,1.4,.05,'#75bd4d');}
  yield 0.73636364;
  p.box(0,6.4,8,4.6,.26,1.1,C.blue);yield 0.74090909;
  label('POLICE station sign','POLICE',5,1.35,0,8.7,7.99,police,C.white,C.blue);yield 0.74545455;
  p.finish();
  yield 0.75;
  const cruiser=car('Police patrol car',C.white,world,.8);yield 0.75454545;
  cruiser.position.set(-5,.31,-38);yield 0.75909091;
  cruiser.rotation.y=-.6;
  yield 0.76363636;
  const cp=new Bricks(cruiser);yield 0.76818182;
  cp.box(0,1.88,-.2,1.3,.2,.4,C.blue);yield 0.77272727;
  cp.finish();yield 0.77727273;
  hydrant(4,-37);

  function redRoofHall(name:string,x:number,z:number,width:number,depth:number,yaw=0,clockTower=false){
    const g=group(name,x,z,yaw),b=new Bricks(g);
    b.box(0,.28,0,width,8.6,depth,'#e7d7a8');b.box(0,.28,depth/2+.08,width,.65,.24,'#c9ad74');
    for(const side of [-1,1]){const face=b.at(0,0,side*depth/2,side<0?Math.PI:0);for(let i=0;i<Math.floor(width/3.3);i++)for(const y of [1.1,4.8])window(face,(i-(Math.floor(width/3.3)-1)/2)*3.3,y,.1,1.6,2.5);}
    for(const side of [-1,1]){const face=b.at(side*width/2,0,0,side*Math.PI/2);for(let i=0;i<Math.floor(depth/3.4);i++)for(const y of [1.1,4.8])window(face,(i-(Math.floor(depth/3.4)-1)/2)*3.4,y,.12,1.7,2.5);}
    const vertices=[-width/2-1,8.9,-depth/2-1,width/2+1,8.9,-depth/2-1,width/2-2,12.2,-depth/2+2,-width/2+2,12.2,-depth/2+2,-width/2-1,8.9,depth/2+1,width/2+1,8.9,depth/2+1,width/2-2,12.2,depth/2-2,-width/2+2,12.2,depth/2-2];
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex([0,1,2,0,2,3,1,5,6,1,6,2,5,4,7,5,7,6,4,0,3,4,3,7,3,2,6,3,6,7]);geo.computeVertexNormals();
    const roof=mesh('Broad red hipped roof',geo,C.roof,0,0,0,g);roof.material.side=THREE.DoubleSide;
    for(const dz of [-depth/2-1,depth/2+1])b.box(0,8.75,dz,width+2,.35,.4,C.red);
    const entry=b.at(0,0,depth/2+.3);entry.box(0,.28,0,6.5,4.7,1,C.cream);for(const dx of [-1.8,0,1.8])entry.box(dx,.6,.56,1.3,3,.12,C.aqua);
    if(clockTower){
      b.box(0,4.9,depth/2,5.4,8.8,4.5,'#edd8a3');b.box(0,13.7,depth/2,5.8,.4,4.9,C.gray);
      mesh('City clock tower spire',new THREE.ConeGeometry(4.1,7,4),'#606d62',0,17.6,depth/2,g).rotation.y=Math.PI/4;
      mesh('City clock face',new THREE.CircleGeometry(1.13,40),C.white,0,11.65,depth/2+2.28,g);
      const hands=b.at(0,11.65,depth/2+2.31);hands.beam(V(0,0,0),V(0,.8,0),.08,.05,C.black);hands.beam(V(0,0,0),V(.57,-.3,0),.08,.05,C.black);
      b.cylinder(0,21.1,depth/2,.08,1.7,C.gray);b.box(.5,22,depth/2,1,.5,.04,C.red);
    }
    b.finish();return g;
  }
  yield 0.78181818;
  const westernHall=redRoofHall('City west red roof hall',-66,-56,25,29,-.05);
  yield 0.78636364;
  const wh=new Bricks(westernHall);yield 0.79090909;
  wh.box(16,.3,10,8,6.5,16,'#e7d7a8');yield 0.79545455;
  wh.box(16,6.8,10,9,.5,17,C.red);yield 0.8;
  wh.box(16,7.3,10,7,.8,14,C.roof);yield 0.80454545;
  for(let i=0;i<5;i++){yield 0.80454545;window(wh,12+i*1.6,1.2,18.1,1.1,2.5);yield 0.80909091;
  }wh.box(14,7.5,8,5.4,4.4,5.4,C.cream);yield 0.81363636;
  wh.box(14,11.9,8,5.8,.3,5.8,'#b39c61');
  yield 0.81818182;
  mesh('West hall red turret',new THREE.ConeGeometry(4.2,5.2,4),C.roof,14,14.8,8,westernHall).rotation.y=Math.PI/4;
  yield 0.82272727;
  wh.box(14,8,10.75,2.4,2.5,.1,C.aqua);yield 0.82727273;
  wh.box(14,8,10.82,.16,2.5,.04,C.white);yield 0.83181818;
  wh.finish();
  // Circular blue fountain and a planted traffic island in front of the clock tower.
  yield 0.83636364;
  bricks.cylinder(36,.3,-35,5.8,.22,C.blue);yield 0.84090909;
  bricks.cylinder(36,.52,-35,4.7,.16,C.white);yield 0.84545455;
  bricks.cylinder(36,.68,-35,4.25,.05,'#78cbdc');
  yield 0.85;
  for(let i=0;i<6;i++){yield 0.85;const a=i*Math.PI/3,x=36+Math.sin(a)*3.5,z=-35+Math.cos(a)*3.5;const curve=new THREE.QuadraticBezierCurve3(V(x,.8,z),V((x+36)/2,5,(z-35)/2),V(36,1,-35));const spray=mesh('City fountain water arc',new THREE.TubeGeometry(curve,20,.035,5,false),'#d3f5f4');spray.castShadow=false;}
  yield 0.85454545;
  bricks.cylinder(36,.72,-35,1.25,1,C.gray);yield 0.85909091;
  for(const x of [35.2,36.8]){yield 0.85909091;fountainFigure(bricks,x,1.72,-35,C.green);}

  // Mint City Diner, with raised pink lettering and a black-and-white checked base.
  yield 0.86363636;
  const diner=group('City Diner',-77,-4,-Math.PI/2);yield 0.86818182;
  const db=new Bricks(diner);
  yield 0.87272727;
  db.box(0,.3,0,17.4,5.2,12.8,'#67b5a6');yield 0.87727273;
  db.box(0,5.5,0,18,.3,13.5,C.white);yield 0.88181818;
  db.box(0,5.8,0,17.4,.18,12.9,'#88c9ae');
  yield 0.88636364;
  for(let row=0;row<2;row++){yield 0.88636364;for(let i=0;i<24;i++)db.box(-8.4+i*.73,.4+row*.45,6.46,.72,.44,.09,(row+i)%2?C.white:C.black);}
  yield 0.89090909;
  for(const x of [-6,-3,0,3,6]){yield 0.89090909;window(db,x,1.7,6.48,2.15,2.5);}
  yield 0.89545455;
  for(const x of [-8.4,8.4]){yield 0.89545455;db.box(x,5.8,0,.25,.4,13,C.white);}
  yield 0.9;
  db.box(0,5.8,5.9,3.6,2.6,.45,'#84c8a7');yield 0.90454545;
  mesh('City Diner arched sign',new THREE.CircleGeometry(1.8,24),'#84c8a7',0,8.4,5.9,diner);
  yield 0.90909091;
  db.box(0,6.1,6.16,1.85,2.4,.1,C.roof);yield 0.91363636;
  label('City Diner pink sign','CITY DINER',14,1.5,0,6.85,6.25,diner,C.pink);yield 0.91818182;
  db.finish();

  yield 0.92272727;
  const academies=(yield* buildSection(prepareCityAcademies(),0.92272727,0.92727273));yield 0.92727273;
  world.add(academies.world);yield 0.93181818;
  updates.push(academies.update);

  // The striped city portal belongs between the police station and driving school.
  yield 0.93636364;
  const portal=group('LEGO City striped street gateway',9,-35),gate=new Bricks(portal);
  yield 0.94090909;
  for(const x of [-6,6]){yield 0.94090909;const b=gate.at(x,.3,0);b.box(0,0,0,1.7,.4,1.7,C.gray);for(let i=0;i<9;i++)b.cylinder(0,.4+i*.6,0,.28,.6,i%2?C.white:C.red);b.cylinder(0,5.8,0,.4,.25,C.yellow);}
  yield 0.94545455;
  label('LEGO City entrance banner','乐高城市',11.5,1.65,0,5.4,.3,portal,C.white,C.aqua);yield 0.95;
  gate.finish();
  yield 0.95454545;
  for(const [x,z]of[[-52,-15],[-51,7],[-43,34],[-28,37],[-6,38],[9,36],[26,-32],[45,-29],[-48,-31],[-7,-35]]){yield 0.95454545;shelter(x,z,x< -50?Math.PI/2:0);}
  yield 0.95909091;
  for(const [x,z]of[[-54,-22],[-55,0],[-51,27],[-37,40],[-17,41],[5,41],[25,35],[-40,-34],[-15,-35],[11,-35],[30,-43],[48,-40],[60,20]]){yield 0.95909091;lamp(x,z);}
  yield 0.96363636;
  for(let row=0;row<3;row++){yield 0.96363636;for(let i=0;i<31;i++){const x=-87+i*5.6,z=-79-row*3.5;if(row===0&&x>13&&x<61)continue;tree(x,z,.85+(i*3+row)%4*.12,(i+row)%5===0);}}
  yield 0.96818182;
  for(const [x,z]of[[-85,-37],[-88,-22],[-86,13],[-75,28],[-66,41],[-55,48],[-34,49],[-15,49],[27,25],[56,39],[82,36],[62,-57],[5,-76],[-24,-74],[-61,-2],[-60,36]]){yield 0.96818182;tree(x,z,.9,(x+z)%3===0);}
  yield 0.97272727;
  const crown=new THREE.IcosahedronGeometry(1,1);
  yield 0.97727273;
  for(const color of ['#8cbd50','#71a943']){yield 0.97727273;const items=foliage.filter(f=>f.color===color),o=new THREE.InstancedMesh(crown,new THREE.MeshStandardMaterial({color,roughness:.8}),items.length);items.forEach((f,i)=>o.setMatrixAt(i,f.matrix));o.name='City woodland foliage';o.castShadow=true;o.receiveShadow=true;world.add(o);}
  yield 0.98181818;
  for(const [i,x,z]of[[0,-52,-26],[1,-48,-34],[2,-23,-34],[3,6,-38],[4,13,-35],[5,-54,14],[6,-48,32],[7,-4,40],[8,6,40],[9,48,-30],[10,50,-42],[11,21,-47],[12,40,-46],[13,61,16],[14,56,22],[15,-55,38],[16,-7,-30],[17,-10,-30],[18,-5,39],[19,-59,-3]]){yield 0.98181818;person(bricks,x,.35,z,[C.red,C.blue,C.white,C.orange][i%4],i*1.1);}
  yield 0.98636364;
  bricks.finish();
  yield 0.99090909;
  markAnimated(...boats, ...cars);
  yield 0.99545455;
  return{world,update:(time:number)=>updates.forEach(fn=>fn(time))};
}
