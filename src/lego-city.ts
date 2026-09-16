import * as THREE from 'three';
import { Bricks } from './bricks';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={cream:'#fff0d2',white:'#f5f4e7',red:'#dc4330',roof:'#cf3625',blue:'#167dbb',navy:'#205689',aqua:'#90d1d7',yellow:'#f5d04d',orange:'#eeb342',green:'#70aa4a',grass:'#9dc352',gray:'#c6c5b4',road:'#bdbbad',asphalt:'#42474b',black:'#253039',pink:'#d67dbd'};
export const LEGO_CITY={
  origin:[-143,.55,-59],yaw:Math.PI/2,scale:.86,
  center:[-129,4,-57],coast:[-134,1,-50],driving:[-143,3,-89],rescue:[-188,5,-32],
} as const;

/** The city streets, coast-guard lagoon and driving schools beyond the orange gateway. */
export function createLegoCity(){
  const world=new THREE.Group();world.name='LEGO City district';world.position.set(...LEGO_CITY.origin);
  world.rotation.y=LEGO_CITY.yaw;world.scale.set(LEGO_CITY.scale,1,LEGO_CITY.scale);
  const bricks=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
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
  function person(b:Bricks,x:number,y:number,z:number,shirt:string,yaw=0,scale=.38){
    const p=b.at(x,y,z,yaw,scale);for(const dx of [-.34,.34])p.box(dx,0,0,.58,1.15,.75,C.navy);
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
    person(b,0,.85,-.35,C.blue,0,.37);
    if(fire){b.box(0,1.9,-.25,1.65,.2,2.3,C.white);for(const x of [-.7,.7])b.box(x,2.1,-.25,.12,.17,2.8,C.gray);for(let i=0;i<7;i++)b.box(0,2.12,-1.4+i*.4,1.4,.12,.11,C.gray);b.box(0,2.18,1.1,1.4,.25,.4,C.blue);}
    b.finish();return g;
  }

  const lagoon=[[-45,-29],[-27,-29],[-17,-22],[-8,-24],[2,-31],[13,-28],[18,-18],[17,-4],[18,12],[19,30],[10,36],[-31,36],[-45,29],[-49,12],[-49,-13]];

  // A compact city block encloses the water and practice roads, with a forest on the west.
  slab('City district lawn',[[-94,-83],[57,-85],[100,-65],[100,0],[86,41],[58,44],[45,36],[14,39],[-10,48],[-53,50],[-88,30],[-98,-7]],-.08,.18,C.grass);
  slab('City pedestrian precinct',[[-88,-73],[-50,-77],[55,-76],[94,-55],[93,-7],[80,35],[55,38],[49,19],[26,26],[12,33],[5,40],[-34,47],[-82,30],[-90,-3]],.11,.16,C.cream,world,[lagoon]);
  const boulevard=new THREE.CatmullRomCurve3([V(-63,0,35),V(-58,0,19),V(-57,0,-10),V(-51.5,0,-24),V(-43,0,-34),V(-21,0,-34),V(9,0,-35),V(23,0,-43),V(40,0,-46),V(58,0,-45)]);
  ribbon('City broad boulevard',boulevard,9.3,.285,C.road);
  const southRoad=new THREE.CatmullRomCurve3([V(-63,0,35),V(-50,0,42),V(-26,0,44),V(-12,0,44),V(-4,0,43)],false,'catmullrom',.15);
  ribbon('Coast guard south boulevard',southRoad,9.3,.285,C.road);
  for(const curve of [boulevard,southRoad]){const n=Math.ceil(curve.getLength()/2.5);for(let i=0;i<n;i++){const a=curve.getPointAt(i/n),b=curve.getPointAt(Math.min(1,(i+.42)/n));a.y=b.y=.342;bricks.beam(a,b,.035,.1,C.white);}}

  // Chamfered lagoon, two branching orange jetties and the three-strip boarding roof.

  slab('Coast guard lagoon coping',lagoon.map(([x,z])=>[x*1.025,z*1.025]),.27,.15,C.white,world,[lagoon]);
  const water=slab('Coast guard academy lagoon',lagoon,.29,.035,'#21b9ec');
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
  const rippleMaterial=new THREE.LineBasicMaterial({color:'#8cdef3',transparent:true,opacity:.22,depthWrite:false});
  for(let row=0;row<17;row++){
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
  const channel=new THREE.CatmullRomCurve3([V(8,0,33),V(10,0,39),V(10,0,45),V(9,0,49)]);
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
  channelSurface('City connecting riverbank',11,-.07,C.green);
  const channelWater=channelSurface('City lagoon outlet',9,0,'#33b6de');channelWater.material=water.material;
  // Low transverse steps and white ripples mark the small cascade in the map.
  for(let row=0;row<3;row++){
    const u=.68+row*.055,p=channel.getPointAt(u),t=channel.getTangentAt(u),n=V(t.z,0,-t.x);
    const a=p.clone().addScaledVector(n,-3.8),b=p.clone().addScaledVector(n,3.8);a.y=b.y=channelHeight(u)+.035;
    bricks.beam(a,b,.085,.25,C.white);
    for(let i=0;i<12;i++){const q=p.clone().addScaledVector(n,-3.65+i*.66).addScaledVector(t,.55);const foam=mesh('City cascade foam',new THREE.SphereGeometry(.23,8,6),'#daf8f4',q.x,channelHeight(u)+.02,q.z);foam.scale.set(1,.2,1.7);foam.castShadow=false;}
  }
  // Convert existing road anchors to the district's rotated local coordinates.
  const roadAnchor=(x:number,z:number)=>V((LEGO_CITY.origin[2]-z)/LEGO_CITY.scale,.31,(x-LEGO_CITY.origin[0])/LEGO_CITY.scale);
  const link=new THREE.CatmullRomCurve3([roadAnchor(-106.02,-55.56),roadAnchor(-101,-54),roadAnchor(-99,-53)],false,'catmullrom',.12);
  const linkVertices:number[]=[],linkIndices:number[]=[];
  for(let i=0;i<=80;i++){
    const u=i/80,p=link.getPointAt(u),t=link.getTangentAt(u),n=V(t.z,0,-t.x).normalize();
    for(const side of [-1,1]){const q=p.clone().addScaledVector(n,4/LEGO_CITY.scale*side);linkVertices.push(q.x,q.y,q.z);}
    if(i<80)linkIndices.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);
    if(i<80){const q=link.getPointAt((i+1)/80),tn=link.getTangentAt((i+1)/80),nn=V(tn.z,0,-tn.x).normalize();for(const side of [-1,1]){
      const a=p.clone().addScaledVector(n,4.15/LEGO_CITY.scale*side),b=q.clone().addScaledVector(nn,4.15/LEGO_CITY.scale*side);bricks.beam(a,b,.18,.34,C.white);
    }}
    if(i%5===0&&i<79){const a=p.clone(),b=link.getPointAt((i+2)/80);a.y+=.018;b.y+=.018;bricks.beam(a,b,.035,.1,C.white);}
  }
  const linkGeometry=new THREE.BufferGeometry();linkGeometry.setAttribute('position',new THREE.Float32BufferAttribute(linkVertices,3));linkGeometry.setIndex(linkIndices);linkGeometry.computeVertexNormals();
  const bridge=mesh('City gateway connecting road',linkGeometry,C.road);bridge.material.side=THREE.DoubleSide;bridge.userData.width=8;
  bridge.userData.centerline=Array.from({length:81},(_,i)=>link.getPointAt(i/80).toArray());
  const coast=group('Coast guard academy station',-17,6);
  const b=new Bricks(coast);b.box(0,.4,0,29,.3,11.8,C.orange);
  for(const x of [-13.4,-4.5,4.5,13.4])for(const z of [-5.1,5.1])b.box(x,.7,z,.28,5.1,.28,C.orange);
  for(let i=0;i<3;i++){
    const z=(i-1)*3.9,y=5.9+(i===1?.35:0),width=i===1?31:28;
    b.box(0,y,z,width,.23,3.7,C.orange);
    b.box(0,y+.23,z,width-.55,.1,3.12,'#edf3d8');
    for(const side of [-1,1]){
      b.box(0,y+.23,z+side*1.74,width,.26,.18,'#f7b428');
      b.box(side*(width/2-.1),y+.23,z,.2,.26,3.6,'#f7b428');
    }
    b.box(0,y-.17,z+1.8,width,.14,.12,C.blue);
  }
  for(const z of [-3.9,3.9]){b.box(0,.75,z,20,.15,.18,C.blue);for(let i=0;i<12;i++)b.box(-9+i*1.65,.9,z,.08,1,.08,C.blue);b.box(0,1.9,z,20,.08,.08,C.blue);}
  label('Coast guard academy sign','海岸警卫学院',14,1.15,0,4.45,4.3,coast,C.navy,C.white);b.finish();
  const jetties=[
    {name:'Northern branching training jetty',points:[[-39,-20],[-37,-20],[-37,-12],[-34,-9],[-27,-9],[-23,-14],[-23,-19],[-25,-21],[-25,-24],[-23,-25],[-21,-23],[-21,-19],[-20,-14],[-16,-11],[-15,-7],[-8,-7],[-5,-9],[-5,-18],[-3,-18],[-3,-9],[-1,-6],[-1,-3],[-4,-2],[-7,-4],[-30,-4],[-31,0],[-35,2],[-38,0],[-39,-5]],trees:[[-35,-6],[-20,-7],[-4,-6]]},
    {name:'Southern branching training jetty',points:[[-37,17],[-33,16],[-31,19],[-10,19],[-5,16],[-2,17],[0,21],[0,29],[4,33],[3,35],[-2,32],[-4,25],[-8,23],[-12,24],[-14,29],[-19,30],[-25,26],[-30,26],[-30,31],[-33,33],[-33,35],[-35,35],[-36,32],[-38,30],[-39,21]],trees:[[-34,22],[-21,22],[-5,20]]},
  ];
  for(const jetty of jetties){
    slab(jetty.name,jetty.points,.35,.5,'#f3b446');
    jetty.trees.forEach(([x,z])=>tree(x,z,.9,true,.85));
    for(let i=0;i<jetty.points.length;i+=3){const [x,z]=jetty.points[i];bricks.cylinder(x,.05,z,.15,.55,'#bb8e38');}
  }
  for(const [x,z]of[[-23,-23],[-18,33]]){
    slab('Lagoon tree island',[[x-1.8,z-1.8],[x+1.4,z-2],[x+2,z],[x+1.4,z+2],[x-1.5,z+2],[x-2,z]],.35,.45,C.orange);
    tree(x,z,.9,false,.8);
  }
  for(const z of [-1,15])bricks.box(-7,.55,z,2,.17,8,C.white);
  bricks.box(-41,.34,6,14,.13,2.4,C.white);
  const hut=group('Coast guard red boathouse',-20,-27);const hb=new Bricks(hut);
  hb.box(0,.36,0,10.5,3.9,5.6,C.red);
  const boathouseRoof=mesh('Boathouse sloped charcoal roof',new THREE.BoxGeometry(11.6,.35,7), '#484546',0,4.9,0,hut);boathouseRoof.rotation.x=.15;
  hb.box(0,5.05,0,1.8,.7,.7,C.gray);for(const x of [-4.8,0,4.8])hb.box(x,5,0,.22,1,.22,C.red);
  for(let i=0;i<14;i++)hb.box(-3.5+i*.52,.4,2.34,.27,.45,.1,i%2?C.white:C.black);hb.finish();
  // Lighthouse and three distinct maritime training structures on the east quay.
  slab('Marine training peninsula',[[8,-31],[17,-29],[19,-19],[18,0],[19,19],[10,22],[5,10],[8,0],[4,-7]],.24,.28,C.white);
  slab('Marine training blue apron',[[9,-29],[15,-27],[17,-18],[16,0],[17,17],[11,19],[8,10],[11,0],[7,-7]],.52,.04,'#a1d9e9');
  const lighthouse=group('Coast guard red white lighthouse',6,5),lb=new Bricks(lighthouse);
  lb.cylinder(0,.28,0,1.55,.18,C.white);
  for(let row=0;row<5;row++)lb.cylinder(0,.45+row*1.1,0,1.15,1.1,row%2?C.white:C.red);
  lb.cylinder(0,5.95,0,1.35,.25,C.white);lb.cylinder(0,6.2,0,.8,1.15,C.yellow);lb.cylinder(0,7.35,0,1.15,.23,C.white);lb.cylinder(0,7.58,0,.12,1,C.white);lb.finish();
  const tower=group('Coast guard lookout and slide',12,-21);const tb=new Bricks(tower);
  for(const x of [-2,2])for(const z of [-1.8,1.8])tb.box(x,.56,z,.22,4.7,.22,C.navy);
  tb.box(0,5.15,0,5,.25,4.6,C.white);tb.box(0,5.4,0,3.6,2.3,3.4,C.white);
  for(const x of [-1.4,0,1.4])tb.box(x,5.75,1.75,1.1,1.3,.08,C.aqua);
  tb.box(0,7.7,0,4.3,.23,4,C.blue);tb.cylinder(0,7.93,0,.11,1.4,C.gray);tb.box(.6,8.75,0,1.2,.5,.08,C.yellow);
  for(const x of [-2.3,2.3])for(const z of [-2.1,2.1]){tb.box(x,5.4,z,.12,1.3,.12,C.white);tb.cylinder(x,6.7,z,.16,.16,C.yellow);}
  for(const z of [-2.1,2.1])tb.box(0,6.55,z,4.6,.12,.12,C.white);
  const helipad=mesh('Lookout roof roundel',new THREE.RingGeometry(.8,1.15,32),C.white,0,7.95,0,tower);helipad.rotation.x=-Math.PI/2;
  const upperSlide=new THREE.CatmullRomCurve3([V(-1,8,-1),V(-2.7,8.3,-2),V(-3,7,-.5),V(-2,6.5,0)]);
  mesh('Lookout upper blue tube',new THREE.TubeGeometry(upperSlide,20,.38,10,false),C.blue,0,0,0,tower);
  for(let i=0;i<8;i++)tb.box(-2.6,.7+i*.55,-2.7+i*.56,1.25,.18,.8,C.gray);
  const slideCurve=new THREE.CatmullRomCurve3([V(2.1,5.3,0),V(3.5,4.5,1),V(3.9,2,3.3),V(2,1,4.6)]);
  mesh('Blue coast guard slide',new THREE.TubeGeometry(slideCurve,24,.5,12,false),C.blue,0,0,0,tower);
  tb.beam(V(-2,6,0),V(-4.3,6.6,1.2),.4,.4,C.yellow);tb.finish();
  function trainingBoat(x:number,z:number){
    const g=group('Coast guard training ship',x,z);const p=new Bricks(g);
    slab('Training ship white hull',[[-2.8,-4],[2.8,-4],[3,2.5],[0,5],[-3,2.5]],.65,1.1,C.white,g);
    slab('Training ship blue hull stripe',[[-2.85,-4],[2.85,-4],[3.05,2.5],[0,5],[-3.05,2.5]],1.25,.25,C.blue,g);
    p.box(0,1.75,-.8,4.8,.22,5.3,C.white);p.box(0,1.97,-1,3.2,2.3,2.6,C.white);p.box(0,2.5,.34,2.8,1.15,.08,C.aqua);p.box(0,4.27,-1,3.7,.2,3.1,C.blue);
    for(const side of [-1,1]){p.box(side*2.5,1.9,-2,.1,1.1,3,C.white);}
    p.box(1.7,2,-2.4,.3,4.5,.3,C.red);p.beam(V(1.7,6.5,-2.4),V(-1.8,6.5,1),.25,.25,C.gray);p.box(-1.8,4.6,1,.1,1.9,.1,C.gray);
    const pipe=new THREE.CatmullRomCurve3([V(2,3.3,1),V(4,2.8,2),V(3.5,1,3.5)]);mesh('Yellow rescue ship tube',new THREE.TubeGeometry(pipe,16,.4,10,false),C.yellow,0,0,0,g);p.finish();
  }
  trainingBoat(13,1);
  const rescueDeck=bricks.at(13,0,1);
  for(const x of [-2.5,2.5])for(const z of [0,3])rescueDeck.box(x,1.8,z,.13,2.7,.13,C.white);
  rescueDeck.box(0,4.5,1.5,5.8,.18,4.5,C.white);
  const pump=group('Yellow coast guard pump house',13,15);const pb=new Bricks(pump);
  pb.box(0,.56,0,4.5,4,4.5,C.white);pb.box(0,4.56,0,5,.3,4.8,C.yellow);for(const x of [-1.3,1.3])pb.box(x,1,2.3,.65,3.4,.1,C.blue);
  for(const x of [-1.2,1.2])pb.cylinder(x,4.86,0,.45,1.15,C.gray);
  for(const side of [-1,1]){const curve=new THREE.CatmullRomCurve3([V(side*1.2,3.8,2.3),V(side*1.5,2.2,3),V(side*2.4,1,4)]);mesh('Yellow pump tube',new THREE.TubeGeometry(curve,12,.38,10,false),C.yellow,0,0,0,pump);}pb.finish();

  // Four training boats occupy the open water around the branching jetties.
  const boatMoorings=[[-39,-23,.65],[-8,-21,-.25],[-31,33,2.5],[5,29,-1.1]];
  const boats:THREE.Group[]=[];
  for(let i=0;i<4;i++){
    const g=group('City lagoon motorboat',0,0);boats.push(g);const p=new Bricks(g),color=i===0||i===3?C.red:C.yellow;
    slab('City motorboat hull',[[-1.25,-1.8],[1.25,-1.8],[1.5,.7],[.8,2],[0,2.6],[-.8,2],[-1.5,.7]],0,.42,C.white,g);
    slab('City motorboat colored deck',[[-1.2,-1.7],[1.2,-1.7],[1.42,.7],[0,2.45],[-1.42,.7]],.42,.4,color,g);
    p.box(0,.82,-.35,1.8,.18,1.4,C.navy);for(const x of [-.47,.47])person(p,x,.84,-.35,x>0?C.blue:C.red,0,.3);p.box(0,.84,.75,1.8,.65,.07,C.aqua);p.finish();
  }
  updates.push(time=>boats.forEach((boat,i)=>{const [x,z,yaw]=boatMoorings[i];boat.position.set(x+Math.sin(time*.0003+i)*.25,.34+Math.sin(time*.002+i)*.025,z+Math.cos(time*.0003+i)*.2);boat.rotation.y=yaw+Math.sin(time*.0004+i)*.04;}));

  // Driving school: a rounded rectangular loop, cross streets and a real roundabout.
  const driving=group('LEGO City driving school',35,0);const d=new Bricks(driving);
  slab('Driving school green island',[[-17,-30],[10,-31],[17,-25],[18,24],[12,32],[-13,31],[-19,23],[-18,-22]],.29,.2,C.grass,driving);
  const loop=new THREE.CatmullRomCurve3([V(-13,0,-25),V(8,0,-25),V(12,0,-21),V(12,0,24),V(7,0,27),V(-12,0,25),V(-14,0,18),V(-14,0,-20)],true,'catmullrom',.12);
  ribbon('Driving school outer road',loop,4.2,.5,C.asphalt,driving);
  const streets=[new THREE.CatmullRomCurve3([V(-13,0,-6),V(0,0,-6),V(12,0,-6)]),new THREE.CatmullRomCurve3([V(-13,0,11),V(0,0,11),V(12,0,11)]),new THREE.CatmullRomCurve3([V(-5,0,-25),V(-5,0,-18),V(2,0,-15),V(3,0,-6)]),new THREE.CatmullRomCurve3([V(3,0,-6),V(2,0,0),V(0,0,6)]),new THREE.CatmullRomCurve3([V(0,0,16),V(0,0,27)])];
  streets.forEach(curve=>ribbon('Driving school cross street',curve,4.2,.501,C.asphalt,driving));
  mesh('Driving school roundabout',new THREE.CylinderGeometry(6.1,6.1,.07,64),C.asphalt,0,.56,11,driving);mesh('Driving school roundabout grass',new THREE.CylinderGeometry(3,3,.1,48),C.grass,0,.66,11,driving);
  for(const curve of [loop,...streets]){const n=Math.ceil(curve.getLength()/.95);for(let i=0;i<n;i++){const a=curve.getPointAt(i/n);if(Math.hypot(a.x,a.z-11)<6.3)continue;const b=curve.getPointAt(Math.min(1,(i+.43)/n));a.y=b.y=.565;d.beam(a,b,.025,.07,'#e7d68d');}}
  for(let i=0;i<32;i++){const a=i*Math.PI/16,b=a+.12;d.beam(V(Math.sin(a)*4.55,.605,11+Math.cos(a)*4.55),V(Math.sin(b)*4.55,.605,11+Math.cos(b)*4.55),.02,.065,C.yellow);}
  for(const [x,z,yaw]of[[12,-13,0],[-14,-10,0],[12,19,0],[-7,-6,Math.PI/2]]){const p=d.at(x,.57,z,yaw);for(let i=0;i<6;i++)p.box(0,.01,(i-2.5)*.45,3.8,.025,.22,C.white);}
  for(const [x,z]of[[-10,-16],[7,-20],[-8,1],[7,2],[-7,21],[7,20]]){d.box(x,.56,z,5.5,.02,6.8,'#b4cf68');}
  function trafficSign(x:number,z:number,type:'stop'|'yield'|'turn'){
    d.cylinder(x,.58,z,.055,2.1,C.gray);
    if(type==='stop'){const panel=mesh('STOP sign',new THREE.CylinderGeometry(.58,.58,.08,8),C.red,x,2.75,z,driving);panel.rotation.x=Math.PI/2;label('Stop sign lettering','STOP',.9,.37,x,2.75,z+.06,driving,C.white);}
    else if(type==='yield'){const shape=new THREE.Shape();shape.moveTo(-.65,.5);shape.lineTo(.65,.5);shape.lineTo(0,-.65);shape.closePath();mesh('Give way triangle',new THREE.ShapeGeometry(shape),C.red,x,2.75,z,driving);const face=mesh('Give way white inset',new THREE.ShapeGeometry(shape),C.white,x,2.76,z+.02,driving);face.scale.setScalar(.73);}
    else{mesh('Blue direction sign',new THREE.CircleGeometry(.5,20),C.blue,x,2.75,z,driving);label('Direction arrow','↱',.7,.7,x,2.75,z+.03,driving,C.white);}
  }
  trafficSign(-2,-9,'stop');trafficSign(0,11,'yield');trafficSign(8,6,'turn');trafficSign(-15,17,'turn');trafficSign(11,-24,'yield');
  for(const [x,z]of[[-3,-7],[15,10],[-10,8],[15,-13]]){d.cylinder(x,.56,z,.06,2.2,C.gray);d.box(x,2.15,z,.35,.9,.25,C.black);for(let i=0;i<3;i++)mesh('Traffic signal',new THREE.CircleGeometry(.09,8),[C.red,C.yellow,C.green][i],x,2.9-i*.25,z+.14,driving);}
  d.box(20,.5,-17,3,.08,14,C.asphalt);d.finish();
  const cars:THREE.Group[]=[];for(let i=0;i<5;i++)cars.push(car('Driving school moving car',[C.red,C.yellow,C.blue,C.white,C.yellow][i],driving,.88));
  updates.push(time=>cars.forEach((g,i)=>{const u=(time*.000021+i/5)%1,p=loop.getPointAt(u),t=loop.getTangentAt(u);g.position.set(p.x,.59,p.z);g.rotation.y=Math.atan2(t.x,t.z);}));
  for(const [x,z]of[[25,-17],[43,-20],[26,1],[42,2],[26,22],[42,20]])tree(x,z,.8,false,.51);

  // Rescue Academy: open yard, four real garage openings, and colourful drill facades.
  const rescue=group('Rescue Academy',-31,-52);const f=new Bricks(rescue);
  f.box(0,.27,0,27,.25,23,C.gray);f.box(0,.52,-.5,25,.06,20,C.asphalt);
  for(const x of [-13,13]){f.box(x,.52,0,.6,5.5,23,C.red);f.box(x,6.02,0,.8,.22,23.3,C.white);}
  f.box(0,.52,-11.2,26,6,.6,C.red);
  for(let i=0;i<4;i++){
    const x=-13+i*6.5;f.box(x,.54,11.1,.55,4.35,.6,C.white);f.box(x+3.25,.54,11.1,5.7,.12,.6,C.gray);f.box(x+3.25,4.66,11.1,5.9,1.3,.65,C.red);f.box(x+3.25,4.36,11.46,5.7,.3,.14,C.green);
    f.box(x+3.25,.59,0,.1,.025,19,'#a6a9a8');
    const fireEngine=car('Rescue Academy fire engine',C.red,rescue,1.05,true);fireEngine.position.set(x+3.25,.6,-3+(i%2)*5);fireEngine.rotation.y=Math.PI;
  }
  f.box(13,.54,11.1,.55,5.4,.6,C.white);f.box(0,5.96,11.1,27,.23,1,C.white);
  for(let i=0;i<9;i++){
    const x=-11.4+i*2.85;f.box(x,1.1,-10.81,2.7,3.8,.18,[C.blue,C.yellow,C.orange,C.aqua][i%4]);
    window(f,x,2.2,-10.66,1.25,1.65);f.box(x,4.9,-10.8,2.75,.45,.3,[C.red,C.yellow,C.blue][i%3]);
  }
  f.box(-12.2,.55,9.8,1.4,8.8,2,C.red);f.box(-11.8,9.35,9.8,2.4,.25,2.4,C.white);
  for(let i=0;i<7;i++)f.box(-11.8,1+i*1.15,10.86,1.9,.45,.1,C.white);
  label('Rescue academy fascia','RESCUE ACADEMY',17,1.05,1,5.25,11.5,rescue,C.white);f.finish();
  hydrant(-38,-33);hydrant(-19,-34);

  // White stepped police station with deep blue trim and green window panes.
  const police=group('LEGO City police station',0,-52,-Math.PI/2);const p=new Bricks(police);
  p.box(0,.3,0,17.5,6.8,14.5,C.white);p.box(0,.3,5.9,5.7,9.8,3.6,C.white);
  p.box(0,7.1,-.5,18,.25,14,C.blue);p.box(0,7.35,-.5,17.5,.15,13.5,C.white);
  p.box(0,10.1,5.9,6.1,.25,4,C.blue);p.box(0,10.35,5.9,5.7,.15,3.6,C.white);
  for(const x of [-8.6,8.6,-2.7,2.7])p.box(x,.35,7.3,.26,6.7,.16,C.blue);
  for(const x of [-6.7,-4.3,4.3,6.7])for(const y of [1.1,3.8]){window(p,x,y,7.32,1.65,2);p.box(x,y+.25,7.48,.6,1.6,.03,'#76bb52');}
  p.box(0,.31,7.76,3,3.1,.12,C.blue);for(const x of [-.75,.75])p.box(x,.6,7.84,1.1,2.4,.035,C.aqua);
  for(const x of [-1.8,0,1.8]){p.box(x,4.1,7.78,1.3,1.8,.15,C.blue);p.box(x,4.3,7.87,.95,1.4,.05,'#75bd4d');}
  p.box(0,6.4,8,4.6,.26,1.1,C.blue);label('POLICE station sign','POLICE',5,1.35,0,8.7,7.99,police,C.white,C.blue);p.finish();
  const cruiser=car('Police patrol car',C.white,world,.8);cruiser.position.set(-5,.31,-38);cruiser.rotation.y=-.6;
  const cp=new Bricks(cruiser);cp.box(0,1.88,-.2,1.3,.2,.4,C.blue);cp.finish();hydrant(4,-37);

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
  const westernHall=redRoofHall('City west red roof hall',-66,-56,25,29,-.05);
  const wh=new Bricks(westernHall);wh.box(16,.3,10,8,6.5,16,'#e7d7a8');wh.box(16,6.8,10,9,.5,17,C.red);wh.box(16,7.3,10,7,.8,14,C.roof);for(let i=0;i<5;i++)window(wh,12+i*1.6,1.2,18.1,1.1,2.5);wh.box(14,7.5,8,5.4,4.4,5.4,C.cream);wh.box(14,11.9,8,5.8,.3,5.8,'#b39c61');
  mesh('West hall red turret',new THREE.ConeGeometry(4.2,5.2,4),C.roof,14,14.8,8,westernHall).rotation.y=Math.PI/4;
  wh.box(14,8,10.75,2.4,2.5,.1,C.aqua);wh.box(14,8,10.82,.16,2.5,.04,C.white);wh.finish();
  const town=redRoofHall('LEGO City clock tower hall',37,-67,40,24,0,true);const th=new Bricks(town);
  th.box(-13,4.5,14,14,.35,5,C.red);for(const x of [-19,-16,-13,-10,-7])th.box(x,.28,16,.18,4.2,.18,C.gray);
  for(let i=0;i<20;i++)th.cylinder(-19.5+i*.67,4.86,16.3,.065,.05,C.white);
  for(let i=0;i<10;i++)th.box(-17.5+i*3.85,.7,12.2,2.9,3.6,.08,[C.blue,C.aqua,'#88b979'][i%3]);th.finish();
  // Circular blue fountain and a planted traffic island in front of the clock tower.
  bricks.cylinder(36,.3,-35,5.8,.22,C.blue);bricks.cylinder(36,.52,-35,4.7,.16,C.white);bricks.cylinder(36,.68,-35,4.25,.05,'#78cbdc');
  for(let i=0;i<6;i++){const a=i*Math.PI/3,x=36+Math.sin(a)*3.5,z=-35+Math.cos(a)*3.5;const curve=new THREE.QuadraticBezierCurve3(V(x,.8,z),V((x+36)/2,5,(z-35)/2),V(36,1,-35));const spray=mesh('City fountain water arc',new THREE.TubeGeometry(curve,20,.035,5,false),'#d3f5f4');spray.castShadow=false;}
  bricks.cylinder(36,.72,-35,1.25,1,C.gray);for(const x of [35.2,36.8])person(bricks,x,1.72,-35,C.green,0,.55);
  slab('City triangular garden island',[[41,-28],[51,-30],[57,-22],[50,-14],[43,-15]],.3,.16,C.green);tree(48,-23,1.2);tree(52,-18,.85,true);

  // Mint City Diner, with raised pink lettering and a black-and-white checked base.
  const diner=group('City Diner',-77,-4,-Math.PI/2);const db=new Bricks(diner);
  db.box(0,.3,0,17.4,5.2,12.8,'#67b5a6');db.box(0,5.5,0,18,.3,13.5,C.white);db.box(0,5.8,0,17.4,.18,12.9,'#88c9ae');
  for(let row=0;row<2;row++)for(let i=0;i<24;i++)db.box(-8.4+i*.73,.4+row*.45,6.46,.72,.44,.09,(row+i)%2?C.white:C.black);
  for(const x of [-6,-3,0,3,6])window(db,x,1.7,6.48,2.15,2.5);
  for(const x of [-8.4,8.4])db.box(x,5.8,0,.25,.4,13,C.white);
  db.box(0,5.8,5.9,3.6,2.6,.45,'#84c8a7');mesh('City Diner arched sign',new THREE.CircleGeometry(1.8,24),'#84c8a7',0,8.4,5.9,diner);
  db.box(0,6.1,6.16,1.85,2.4,.1,C.roof);label('City Diner pink sign','CITY DINER',14,1.5,0,6.85,6.25,diner,C.pink);db.finish();

  // Orange driving-school reception and open junior circuit, adjacent to the main roads.
  const school=group('Junior driving school pavilion',66,22,-Math.PI/2);school.scale.set(1.25,1,.75);const sb=new Bricks(school);
  sb.box(0,.3,0,17.2,.22,25.5,C.gray);
  for(const x of [-8,8])for(const z of [-11,0,11])sb.box(x,.52,z,.4,5.2,.4,C.orange);
  sb.box(0,5.72,5.5,18,.3,15,C.orange);sb.box(0,6.02,5.5,17.3,.09,14.3,C.white);
  sb.box(0,.52,12,16,3.5,.5,'#dec8a0');for(const x of [-5.8,-2,2,5.8])window(sb,x,1,12.3,2.6,2.4);
  for(const z of [-12,-8,-4]){sb.box(0,5.72,z,18,.3,.4,C.orange);for(const x of [-5,0,5])sb.box(x,5.72,-8,.2,.2,8,C.white);}
  label('Driving school pavilion sign','驾驶学校',12,1.2,0,4.15,12.32,school,C.navy,C.white);sb.finish();
  const juniorCurve=new THREE.CatmullRomCurve3([V(-5,0,-10),V(5,0,-10),V(5,0,-4),V(-5,0,-4)],true,'catmullrom',.1);ribbon('Junior driving loop',juniorCurve,1.5,.57,C.asphalt,school);
  const juniorCar=car('Junior driving car',C.yellow,school,.6);updates.push(time=>{const u=time*.00003%1,p=juniorCurve.getPointAt(u),t=juniorCurve.getTangentAt(u);juniorCar.position.set(p.x,.63,p.z);juniorCar.rotation.y=Math.atan2(t.x,t.z);});

  const station=group('LEGO City railway station',83,-24,-Math.PI/2);const st=new Bricks(station);
  st.box(0,.3,0,28,.3,13,C.gray);st.box(0,.6,0,27,4.6,11,C.navy);st.box(0,5.2,0,29,.4,13,C.navy);
  for(const x of [-9,0,9]){st.box(x,5.6,0,8.4,.2,12,C.yellow);st.box(x,.6,5.6,6,2.6,.12,'#9ab9ae');}
  const roof=new THREE.ConeGeometry(4.2,4.5,4);mesh('Rail station tower roof',roof,'#59615f',0,9.15,0,station).rotation.y=Math.PI/4;st.box(0,5.8,0,4,1.2,4,'#d8c998');label('City station sign','LEGO CITY STATION',22,1,0,4.2,5.7,station,C.yellow);st.finish();
  const railCurve=new THREE.CatmullRomCurve3([V(95,0,-77),V(94,0,-43),V(94,0,-9),V(94,0,20),V(87,0,38),V(73,0,42)]);
  for(let i=0;i<100;i++){const u=i/100,n=(i+1)/100,p=railCurve.getPointAt(u),q=railCurve.getPointAt(n),t=railCurve.getTangentAt(u),normal=V(t.z,0,-t.x);for(const side of [-1,1]){const a=p.clone().addScaledVector(normal,side*.66),b=q.clone().addScaledVector(normal,side*.66);a.y=b.y=.6;bricks.beam(a,b,.09,.09,C.navy);}const tie=bricks.at(p.x,.45,p.z,Math.atan2(t.x,t.z));tie.box(0,0,0,1.7,.13,.2,C.green);}

  // The striped city portal belongs between the police station and driving school.
  const portal=group('LEGO City striped street gateway',9,-35),gate=new Bricks(portal);
  for(const x of [-6,6]){const b=gate.at(x,.3,0);b.box(0,0,0,1.7,.4,1.7,C.gray);for(let i=0;i<9;i++)b.cylinder(0,.4+i*.6,0,.28,.6,i%2?C.white:C.red);b.cylinder(0,5.8,0,.4,.25,C.yellow);}
  label('LEGO City entrance banner','乐高城市',11.5,1.65,0,5.4,.3,portal,C.white,C.aqua);gate.finish();
  for(const [x,z]of[[-52,-15],[-51,7],[-43,34],[-28,37],[-6,38],[9,36],[26,-32],[51,-34],[-48,-31],[-7,-35]])shelter(x,z,x< -50?Math.PI/2:0);
  for(const [x,z]of[[-54,-22],[-55,0],[-51,27],[-37,40],[-17,41],[5,41],[25,35],[-40,-34],[-15,-35],[11,-35],[30,-43],[53,-39],[60,20]])lamp(x,z);
  for(let row=0;row<3;row++)for(let i=0;i<31;i++){const x=-87+i*5.6,z=-79-row*3.5;if(row===0&&x>13&&x<61)continue;tree(x,z,.85+(i*3+row)%4*.12,(i+row)%5===0);}
  for(const [x,z]of[[-85,-37],[-88,-22],[-86,13],[-75,28],[-66,41],[-55,48],[-34,49],[-15,49],[27,25],[56,39],[82,36],[62,-57],[5,-76],[-24,-74],[-61,-2],[-60,36]])tree(x,z,.9,(x+z)%3===0);
  const crown=new THREE.IcosahedronGeometry(1,1);
  for(const color of ['#8cbd50','#71a943']){const items=foliage.filter(f=>f.color===color),o=new THREE.InstancedMesh(crown,new THREE.MeshStandardMaterial({color,roughness:.8}),items.length);items.forEach((f,i)=>o.setMatrixAt(i,f.matrix));o.name='City woodland foliage';o.castShadow=true;o.receiveShadow=true;world.add(o);}
  for(const [i,x,z]of[[0,-52,-26],[1,-48,-34],[2,-23,-34],[3,6,-38],[4,13,-35],[5,-54,14],[6,-48,32],[7,-4,40],[8,6,40],[9,48,-30],[10,50,-42],[11,21,-47],[12,40,-46],[13,61,16],[14,56,22],[15,-55,38],[16,-7,-30],[17,-10,-30],[18,-5,39],[19,-59,-3]])person(bricks,x,.35,z,[C.red,C.blue,C.white,C.orange][i%4],i*1.1);
  bricks.finish();
  return{world,update:(time:number)=>updates.forEach(fn=>fn(time))};
}
