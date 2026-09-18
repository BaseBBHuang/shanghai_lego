import * as THREE from 'three';
import { Bricks } from './bricks';
import { polygonShapes } from './river-surface';
import polygonClipping, { type Polygon } from 'polygon-clipping';

type Point=readonly [number,number];
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={red:'#c8222c',scarlet:'#e12724',cream:'#f5edd7',white:'#fff7e3',gold:'#d4a339',wood:'#ac793b',black:'#303031',green:'#187b42',grass:'#38884c',water:'#33b9db',gray:'#a7aaa3'};

/** Detailed LEGO assemblies share the existing district footprint and pedestrian approaches. */
function assembly(name:string){
  const root=new THREE.Group();root.name=name;const b=new Bricks(root),materials=new Map<string,THREE.MeshStandardMaterial>();
  function mesh(name:string,geometry:THREE.BufferGeometry,color:string){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.4,side:THREE.DoubleSide}));
    const m=new THREE.Mesh(geometry,materials.get(color)!);m.name=name;m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
  }
  function slab(name:string,outline:readonly Point[],y:number,h:number,color:string){
    const g=new THREE.ExtrudeGeometry(polygonShapes([[outline.map(([x,z])=>[x,z])]]),{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);
    const m=mesh(name,g,color);m.position.y=y;return m;
  }
  function railing(points:readonly Point[],y:number,h=1.12){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[qx,qz]=points[i],length=Math.hypot(qx-x,qz-z),p=b.at((x+qx)/2,y,(z+qz)/2,Math.atan2(-(qz-z),qx-x));
      p.box(0,h,0,length,.14,.15,C.red);p.box(0,.15,0,length,.12,.13,C.red);
      const bars=Math.ceil(length/.65);for(let j=0;j<=bars;j++)p.box(-length/2+length*j/bars,0,0,.12,h+.13,.13,C.red);
    }
  }
  function lantern(p:Bricks,x:number,y:number,z:number,size=1){
    const q=p.at(x,y,z,0,size);q.cylinder(0,0,0,.09,.24,C.black);
    for(let i=0;i<5;i++)q.cylinder(0,-.17-i*.17,0,.3+Math.sin((i+1)*Math.PI/6)*.2,.18,i%2?C.red:C.scarlet);
    q.cylinder(0,-.95,0,.12,.13,C.gold);
  }
  function lamp(x:number,z:number,yaw=0){
    const p=b.at(x,.57,z,yaw);p.box(0,0,0,.25,4.7,.25,C.red);p.box(0,4.6,0,4.5,.3,.32,C.red);
    p.box(0,3.9,0,2.2,.18,.18,C.red);for(const dx of [-.65,.65])p.box(dx,3.9,0,.16,.7,.16,C.red);
    for(const dx of [-1.9,1.9])lantern(p,dx,4.55,0,.85);
  }
  function shelter(x:number,z:number,yaw=0){
    const p=b.at(x,.47,z,yaw);for(const dx of [-1.8,1.8])p.box(dx,0,0,.25,3.1,.25,C.red);
    p.box(0,3.08,0,4.6,.22,3.2,C.red);p.box(0,3.3,0,4.4,.16,3.02,C.black);
    for(let dx=-1.75;dx<=1.8;dx+=.7)p.box(dx,3.46,0,.66,.05,2.92,C.black);
  }
  function tree(x:number,z:number,y=0,scale=1,pink=false){
    const p=b.at(x,y,z,0,scale);p.box(0,0,0,.24,3.4,.24,C.wood);
    for(let i=0;i<8;i++){
      const a=i*2.4,r=i%2?1.1:.6,px=Math.cos(a)*r,pz=Math.sin(a)*r,h=2.6+i%3*.55;
      p.beam(V(0,1.7,0),V(px,h,pz),.16,.16,C.wood);
      p.box(px,h,pz,1.5,.43,1.2,pink?'#eea0cf':'#65ac49');
      p.box(px+.12,h+.43,pz,1.1,.34,.9,pink?'#f5b4dc':'#81bc58');
      for(const dx of [-.4,.4])p.at(px+dx,h+.76,pz,0,.3).stud(0,0,0,pink?'#f5b4dc':'#81bc58');
    }
  }
  function pyramid(x:number,z:number,w:number,d:number,y:number,rise:number,color:string){
    const p=b.at(x,0,z);for(let i=0;i<9;i++){const k=1-i/9;p.box(0,y+i*rise/9,0,w*k,rise/9+.035,d*k,color);}
    for(const dx of [-w/2,w/2])for(const dz of [-d/2,d/2])p.at(dx*.91,y+.12,dz*.91,0,.25).stud(0,0,0,color);
  }
  function graphic(name:string,x:number,z:number,w:number,d:number,draw:(ctx:CanvasRenderingContext2D)=>void){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=768;const ctx=canvas.getContext('2d')!;draw(ctx);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:texture,transparent:true,depthWrite:false,roughness:.9}));
    m.name=name;m.rotation.x=-Math.PI/2;m.position.set(x,.54,z);m.receiveShadow=true;root.add(m);
  }
  return {root,b,mesh,slab,railing,lantern,lamp,shelter,tree,pyramid,graphic};
}

export function createDetailedWaterPavilion(){
  const {root,b,mesh,slab,railing,lamp,shelter,tree}=assembly('Ninjago octagonal water pavilion');
  // Three indented basins leave a rear approach and two diagonal walks to the central island.
  const left:Point[]=[[-2.6,-19],[-10,-19],[-14,-15],[-12,-11],[-16,-7],[-18,-1],[-16,4],[-12,6],[-13,8],[-7.8,6.5],[-8.6,2],[-8.6,-5],[-5.6,-8],[-2.6,-8],[-2.6,-14],[-4.5,-14],[-4.5,-15.5],[-2.6,-15.5]];
  const right=left.map(([x,z])=>[-x,z] as Point).reverse();
  const front:Point[]=[[-7.5,9],[-12,11],[-14,14],[-11,19],[-4,19],[-4,17],[4,17],[4,19],[11,19],[14,14],[12,11],[7.5,9],[4,10.5],[-4,10.5]];
  const island:Point[]=[[-8,-7],[-8,-10.5],[-6,-12],[-3,-10.5],[0,-9],[3,-10.5],[6,-12],[8,-10.5],[8,-7],[9,-2],[8,5],[5,8],[2,8.8],[0,8.2],[-3,8.8],[-7,7],[-9,2]];
  const pinkBeds:Point[][]=[[[10.5,5.9],[14.5,5.9],[15.2,8.8],[12.5,9.8],[10.5,8]],[[8.3,14.8],[11.6,14.8],[12.2,17.6],[8.5,18]]];
  for(const [i,outline]of [left,right,front].entries()){
    slab(`Pavilion pool ${i+1} stone edge`,outline,.33,.17,'#cbbf98');
    const center=outline.reduce((p,q)=>[p[0]+q[0]/outline.length,p[1]+q[1]/outline.length] as Point,[0,0] as Point);
    const water=outline.map(([x,z])=>[center[0]+(x-center[0])*.955,center[1]+(z-center[1])*.96] as Point);
    const exclusions=[island,...pinkBeds].map(points=>[points.map(([x,z])=>[x,z])] as Polygon);
    const basin:Polygon=[water.map(([x,z])=>[x,z])];
    const shapes=polygonShapes(polygonClipping.difference(basin,...exclusions));
    const geometry=new THREE.ExtrudeGeometry(shapes,{depth:.045,bevelEnabled:false});geometry.rotateX(-Math.PI/2);
    mesh(`Pavilion pool ${i+1} water`,geometry,C.water).position.y=.5;railing([...outline,outline[0]],.53);
  }
  slab('Pavilion planted island stone footing',island,.36,.26,'#8f9464');slab('Pavilion planted island',island.map(([x,z])=>[x*.96,z*.96]),.62,.12,C.grass);
  for(const outline of pinkBeds){slab('Pavilion cherry island stone border',outline,.36,.2,'#8f9464');slab('Pavilion cherry island grass',outline,.56,.1,C.grass);}
  const apron:Point[]=[[-5.8,-7],[5.8,-7],[7.4,-3],[7.4,3],[5.8,6],[-5.8,6],[-7.4,3],[-7.4,-3]];
  slab('Pavilion ivory perimeter walk',apron,.74,.14,C.cream);
  // An eight-sided gray enclosure, red corner posts and warm timber eaves.
  const radius=6.35,apothem=radius*Math.cos(Math.PI/8),wallWidth=2*radius*Math.sin(Math.PI/8);
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4,p=b.at(Math.sin(angle)*apothem,.88,Math.cos(angle)*apothem,angle);
    if(i===4){for(const dx of [-1.72,1.72])p.box(dx,0,0,1.38,5.4,.4,C.gray);p.box(0,4.25,0,wallWidth,1.15,.4,C.gray);}
    else for(let row=0;row<8;row++)for(let col=0;col<4;col++)p.box((col-1.5)*wallWidth/4,row*.675,0,wallWidth/4-.025,.652,.4,row%3===0?'#b3b5ad':C.gray);
    p.box(0,5.4,0,wallWidth+.35,.33,.66,C.wood);p.box(0,.05,.24,wallWidth,.17,.12,'#c4c5b8');
    const a=angle+Math.PI/8,px=Math.sin(a)*radius,pz=Math.cos(a)*radius;b.cylinder(px,.88,pz,.22,5.6,C.red);
    b.box(px,6.28,pz,.5,.4,.5,C.wood);
  }
  // Layered octagonal plates form a pitched roof; the corner wedges lift the eaves.
  const polygon=(r:number)=>Array.from({length:8},(_,i)=>[Math.sin(Math.PI/8+i*Math.PI/4)*r,Math.cos(Math.PI/8+i*Math.PI/4)*r] as Point);
  for(let tier=0;tier<25;tier++){
    const t=tier/24,r=8.6*(1-t)+.35*t;slab('Pavilion black sloped roof course',polygon(r),6.72+4.7*t,.22,C.black);
  }
  for(let i=0;i<8;i++){
    const a=Math.PI/8+i*Math.PI/4,p=b.at(0,0,0,a);
    p.beam(V(0,6.45,6.1),V(0,6.7,8.65),.3,.3,C.wood);
    for(let j=0;j<4;j++)p.box(0,6.75+j*.2,7.15+j*.5,1.35-j*.2,.3,.7,C.black);
    p.beam(V(0,7.1,8.5),V(0,7.8,9),.22,.26,C.wood);
    p.beam(V(0,7.3,7.15),V(0,11.48,.3),.16,.15,'#3e3c3a');
  }
  railing([[-7.5,5.5],[-5.8,7],[5.8,7],[7.5,5.5]],.88,1);
  for(const [x,z,yaw]of[[-6.8,-19.4,0],[6.8,-19.4,0],[-15.3,-12.5,-.65],[15.3,-12.5,.65],[-17.8,-4,Math.PI/2],[17.8,-4,Math.PI/2],[-16,6,Math.PI/2],[16,6,Math.PI/2],[-12,15,-.65],[12,15,.65],[-6.8,19.3,0],[6.8,19.3,0]])lamp(x,z,yaw);
  shelter(-14.6,-7.6,-.45);shelter(14.6,-7.6,.45);shelter(0,17.4);
  tree(-6.3,-9.6,.75,1.45);tree(6.3,-9.6,.75,1.45);tree(-8,1,.75,.85);tree(8,1,.75,.85);
  tree(13.2,7.6,.67,1.35,true);tree(9.8,16.2,.67,1.2,true);
  b.finish();return root;
}

export function createDetailedTrainingCourt(){
  const {root,b,mesh,slab,railing,lantern,shelter,tree,pyramid,graphic}=assembly('Ninjago adventure training playground');
  const outline:Point[]=[[-20,-12],[-15,-16],[-3,-16],[3,-13],[13,-13],[19,-8],[20,7],[17,12],[18,17],[6,18],[-6,17],[-18,14],[-21,8]];
  slab('Training playground planted border',outline,.325,.1,'#70a65a');
  slab('Training playground ivory curb',outline.map(([x,z])=>[x*.93,z*.93]),.425,.065,C.white);
  slab('Training playground grey paving',outline.map(([x,z])=>[x*.905,z*.905]),.49,.03,'#d2d0c3');
  // Leave the two openings facing the central promenade and the south gate.
  railing([[-20,-12],[-15,-16],[-3,-16],[3,-13],[13,-13],[19,-8],[20,3]],.45,1.15);
  railing([[19,9],[17,12],[18,17],[6,18],[-6,17],[-18,14],[-21,8],[-20,-12]],.45,1.15);
  // White four-post canopy at the rear, beside the circular ride.
  const tent=b.at(-11,.52,-9);for(const x of [-3.4,3.4])for(const z of [-3,3])tent.cylinder(x,0,z,.1,3.8,C.white);
  const canopyVertices:number[]=[];
  const corners=[V(-3.9,0,-3.5),V(3.9,0,-3.5),V(3.9,0,3.5),V(-3.9,0,3.5)];
  for(let face=0;face<4;face++){
    const a=corners[face],q=corners[(face+1)%4],rows=12;
    const vertex=(u:number,v:number)=>a.clone().multiplyScalar(u).addScaledVector(q,v).setY(4.32+2.15*Math.pow(Math.max(0,1-u-v),1.4)+.2*(u-v)**2).add(V(-11,0,-9));
    for(let i=0;i<rows;i++)for(let j=0;j<rows-i;j++){
      const a=vertex(i/rows,j/rows),q=vertex((i+1)/rows,j/rows),r=vertex(i/rows,(j+1)/rows);canopyVertices.push(...a.toArray(),...q.toArray(),...r.toArray());
      if(i+j<rows-1){const s=vertex((i+1)/rows,(j+1)/rows);canopyVertices.push(...q.toArray(),...s.toArray(),...r.toArray());}
    }
  }
  const canopyGeometry=new THREE.BufferGeometry();canopyGeometry.setAttribute('position',new THREE.Float32BufferAttribute(canopyVertices,3));canopyGeometry.computeVertexNormals();mesh('Training white peaked shade canopy',canopyGeometry,C.white);
  for(const x of [-3.4,3.4])tent.box(x,2.9,0,.1,.3,6.7,C.white);
  const timber='#ad7b3c',deck='#6c6b60';
  function platform(x:number,z:number,w:number,d:number,h:number,main=false){
    const p=b.at(x,.52,z);for(const dx of [-w/2+.35,w/2-.35])for(const dz of [-d/2+.35,d/2-.35])p.cylinder(dx,0,dz,.14,h+2.75,timber);
    p.box(0,h-.22,0,w,.24,d,deck);for(let dx=-w/2+.3;dx<w/2;dx+=.55)p.box(dx,h+.02,0,.52,.05,d-.08,deck);
    if(main){pyramid(x,z,w+1,d+1,.52+h+2.65,1.55,C.green);for(let i=0;i<6;i++)p.cylinder(0,h+4.2+i*.23,0,.48-i*.066,.23,'#e2ba39');}
    else{
      for(let i=0;i<7;i++)p.box(0,h+2.65+i*.18,0,w+1-i*.12,.2,(d+1)*(1-i/7),C.green);
    }
  }
  platform(1,-3,7,6,3.5,true);platform(-7,-2,4,3.8,2.9);platform(0,5.5,4.2,3.8,2.2);
  function stairs(x:number,z:number,width:number,run:number,bottom:number,top:number,yaw=0){
    const p=b.at(x,.52,z,yaw),steps=Math.ceil((top-bottom)/.32);
    for(let i=0;i<steps;i++)p.box(0,bottom+i*(top-bottom)/steps,-i*run/steps,width,.18,run/steps+.05,deck);
    for(const dx of [-width/2,width/2])p.beam(V(dx,bottom,-.2),V(dx,top,-run),.12,.18,timber);
  }
  stairs(-7,4.1,2.4,4.2,0,2.9);stairs(-3.4,5.5,2.1,3.2,.4,2.2,Math.PI/2);stairs(0,2.9,2.25,3.2,2.2,3.5);
  stairs(-4.9,-2,2.1,2.4,2.9,3.5,-Math.PI/2);b.box(-4.9,.92,5.5,2.5,.2,2.5,deck);
  // Open-ended, hollow red tubes with visible module collars and support feet.
  function tube(name:string,points:THREE.Vector3[],r:number){
    const path=new THREE.CatmullRomCurve3(points,false,'catmullrom',.25);
    mesh(name,new THREE.TubeGeometry(path,48,r,16,false),C.scarlet);
    const inner=mesh(`${name} dark interior`,new THREE.TubeGeometry(path,48,r-.09,16,false),'#a91d22');inner.material=(inner.material as THREE.MeshStandardMaterial).clone();(inner.material as THREE.MeshStandardMaterial).side=THREE.BackSide;
    for(let i=0;i<=10;i++){
      const u=i/10,p=path.getPointAt(u),q=mesh(`${name} segment collar`,new THREE.TorusGeometry(r,.09,6,16),C.red);q.position.copy(p);q.quaternion.setFromUnitVectors(V(0,0,1),path.getTangentAt(u));
      if(i===3||i===7){b.cylinder(p.x,.52,p.z,.1,Math.max(.1,p.y-r-.52),timber);}
    }
  }
  tube('Training front red tunnel slide',[V(1.9,3.2,5.8),V(4,2.9,6.6),V(5.7,1.8,8.5),V(6,1.4,11)],.75);
  tube('Training upper red spiral slide',[V(4.1,4.5,-3.5),V(6.8,4.2,-4),V(8,3.3,-2.2),V(6.4,2.7,-.9),V(6.9,1.4,1),V(9,1.35,1.3)],.78);
  for(const [x,z,yaw]of[[-10,-3,0],[-11,1,0],[-9,7,0],[-4,8,0],[3.6,8,Math.PI],[7,-7,Math.PI],[10,-5,Math.PI]]){
    const p=b.at(x,.52,z,yaw);p.box(0,0,0,.22,3.1,.22,timber);p.box(.7,2.95,0,1.6,.19,.22,timber);p.box(1.4,1.9,0,.13,1.1,.14,timber);
    lantern(p,1.4,2.85,0,.47);lantern(p,1.4,2.1,0,.47);
  }
  // Wind and fire are printed play-surface graphics, with the same placement as the reference.
  graphic('Training blue spiral ground emblem',-12,6.3,10,10,ctx=>{
    ctx.translate(384,384);ctx.fillStyle='#78cbd6';ctx.strokeStyle='#fff3d3';ctx.lineWidth=18;ctx.beginPath();ctx.arc(0,0,350,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.strokeStyle='#d76470';ctx.lineWidth=24;ctx.beginPath();ctx.arc(0,0,320,0,Math.PI*2);ctx.stroke();
    for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*Math.PI*2/5);ctx.fillStyle=i%2?'#d95b62':'#529acf';ctx.beginPath();ctx.moveTo(40,-40);ctx.bezierCurveTo(110,-210,320,-120,274,148);ctx.bezierCurveTo(240,-40,128,94,40,-40);ctx.fill();ctx.restore();}
    ctx.fillStyle='#dc6572';ctx.strokeStyle=C.white;ctx.lineWidth=12;ctx.beginPath();ctx.arc(0,0,54,0,Math.PI*2);ctx.fill();ctx.stroke();
  });
  graphic('Training red and yellow flame ground emblem',-3,10.5,9,9,ctx=>{
    ctx.fillStyle='#d87979';ctx.strokeStyle=C.white;ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(160,650);ctx.bezierCurveTo(55,480,55,150,160,95);ctx.bezierCurveTo(300,-25,405,205,490,126);ctx.bezierCurveTo(492,268,668,216,690,420);ctx.bezierCurveTo(747,651,374,768,160,650);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffdb54';ctx.beginPath();ctx.moveTo(209,555);ctx.bezierCurveTo(165,479,233,407,185,318);ctx.bezierCurveTo(303,346,312,434,332,469);ctx.bezierCurveTo(448,438,301,219,387,143);ctx.bezierCurveTo(337,315,609,316,475,537);ctx.bezierCurveTo(574,539,621,467,655,431);ctx.bezierCurveTo(614,641,350,637,209,555);ctx.fill();
  });
  graphic('Training blue wave under golden rings',11,12.9,8,5,ctx=>{ctx.fillStyle='#71cddd';ctx.strokeStyle=C.white;ctx.lineWidth=25;ctx.beginPath();ctx.moveTo(45,400);ctx.bezierCurveTo(196,135,320,512,456,327);ctx.bezierCurveTo(570,173,580,538,716,383);ctx.bezierCurveTo(692,716,180,657,45,400);ctx.fill();ctx.stroke();});
  for(const x of [8.9,13.2]){
    const hoop=mesh('Training upright golden ring',new THREE.TorusGeometry(1.48,.32,6,20),C.gold);hoop.position.set(x,2.25,12.9);
    b.box(x,.52,12.9,2.4,.35,1.6,C.gold);
    for(let i=0;i<12;i++){const a=i*Math.PI/6,p=V(x+Math.cos(a)*1.5,2.25+Math.sin(a)*1.5,12.9);b.box(p.x,p.y-.21,p.z,.48,.42,.8,'#ecc739');}
  }
  const climbingShape=new THREE.Shape();climbingShape.moveTo(-.95,0);climbingShape.bezierCurveTo(-1.05,1.7,.75,2.1,-.15,4);climbingShape.bezierCurveTo(1.1,3.4,.6,2.6,.95,0);climbingShape.closePath();
  for(const [x,y]of[[-.4,.55],[.4,.55],[-.2,1.15],[.35,1.25],[.15,1.85],[.28,2.45]]){const hole=new THREE.Path();hole.absarc(x,y,.16,0,Math.PI*2,true);climbingShape.holes.push(hole);}
  const climb=mesh('Training yellow curved climbing panel',new THREE.ExtrudeGeometry(climbingShape,{depth:.28,bevelEnabled:true,bevelThickness:.04,bevelSize:.04,bevelSegments:1}),'#eacb34');climb.position.set(12,.52,-1);climb.rotation.y=-.45;
  shelter(19,-3,Math.PI/2);shelter(18,11,Math.PI/2);shelter(3,17);shelter(-10,15);
  for(const [x,z,s]of[[-17,-13,1.25],[-19,10,1.3],[-13,15,1.1],[0,17,1.15],[9,17,1.1],[17,-10,1.3]])tree(x,z,.46,s,true);
  // A small red samurai mech stands outside the front rail on its own pedestal.
  const robot=b.at(-2,.45,20,0,.78);robot.cylinder(0,0,0,2.1,.24,'#c5c2b7');
  for(const dx of [-.8,.8]){robot.box(dx,.25,.3,1.1,.55,1.8,C.red);robot.box(dx,.8,0,.7,1.25,.8,C.black);robot.box(dx,1.7,-.12,1,1,.95,C.red);}
  robot.box(0,2.5,0,2.5,1.5,1.25,C.black);robot.box(0,2.65,.72,1.3,1.15,.2,C.red);robot.box(0,4.1,0,1.3,1.1,1.1,C.red);robot.box(0,4.45,.61,1,.25,.15,'#e0bd42');
  for(const side of [-1,1]){robot.box(side*1.8,3.3,0,1,.7,1.3,C.red);robot.beam(V(side*1.7,3.3,0),V(side*2.5,2.1,.65),.58,.62,C.black);robot.box(side*2.5,1.9,.65,.8,.65,.8,C.red);robot.beam(V(side*.55,5,0),V(side*1.15,5.8,0),.15,.18,C.gold);}
  robot.beam(V(-2.8,1.8,1.2),V(3.1,4.7,1.2),.18,.25,'#9a9d9a');
  b.finish();return root;
}
