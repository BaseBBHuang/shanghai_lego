import { finishWork } from './loading-work';
import { markAnimated } from './scene-performance';
import { placeFeature,fromReference,KINGDOM_PLACEMENTS } from './kingdom-layout';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { K,V,kingdomAssembly,type KingdomAssembly,type Point } from './kingdom-builders';

export function addDragonFigure(b:Bricks,scale=1,wings=false){
  const p=b.at(0,0,0,0,scale);p.box(0,0,0,2.6,2,4.5,K.green);p.box(0,1.7,1.3,2.1,3,2,K.green);p.box(0,3.9,2.4,2.8,1.8,3,K.green);p.box(0,3.6,4.2,2.4,.7,2.4,K.green);p.box(0,3.2,4.3,2.1,.3,2.1,K.gold);
  for(const side of [-1,1]){p.box(side*1.4,4.6,3.1,.16,.6,.8,K.cream);p.box(side*1.49,4.7,3.2,.12,.35,.4,K.black);p.beam(V(side*.85,5.3,1.8),V(side*1.25,6.6,1.2),.3,.4,K.gold);p.beam(V(side*1.2,.3,1),V(side*2.2,-.3,2),.55,.8,K.green);}
  for(let i=0;i<6;i++)p.box(0,2.2-i*.16,-1.8-i*.55,.55,.9,.7,K.gold);
  p.beam(V(0,1,-2),V(0,1,-5),.7,.7,K.green);p.beam(V(0,1,-5),V(0,2,-6),.4,.4,K.green);
  if(wings)for(const side of [-1,1])for(let i=0;i<6;i++){p.beam(V(side,1.7,-.2),V(side*(3+i*.35),3.8-i*.15,-2+i*.8),.2,.3,K.green);p.box(side*(2.8+i*.3),2.4-i*.05,-1.9+i*.62,2.2-i*.18,.15,.85,i%2?'#a9c349':'#6dac42');}
}

export function addCoaster(a:KingdomAssembly,name:string,points:THREE.Vector3[],speed:number,small=false){
  const root=new THREE.Group();root.name=name;a.root.add(root);const b=new Bricks(root);
  const track=new THREE.CatmullRomCurve3(points,true,'catmullrom',.3);track.arcLengthDivisions=3000;root.userData.trackPoints=points.map(p=>p.toArray());
  const sideAt=(u:number)=>V().crossVectors(V(0,1,0),track.getTangentAt(u)).normalize(),segments=small?380:1200;
  for(const side of [-1,1]){const p=Array.from({length:segments+1},(_,i)=>track.getPointAt(i/segments).addScaledVector(sideAt(i/segments),side*(small?.68:.83)));a.mesh(`${name} continuous rail`,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,true),segments,.13,6,true),K.green,root);}
  const sleepers=Math.ceil(track.getLength()/.85);
  for(let i=0;i<sleepers;i++){const u=i/sleepers,p=track.getPointAt(u),s=sideAt(u);b.beam(p.clone().addScaledVector(s,-1.05),p.clone().addScaledVector(s,1.05),.13,.17,'#78973e');if(i%8===0){b.cylinder(p.x,.2,p.z,.13,p.y-.2,'#728145');b.box(p.x,.15,p.z,.8,.2,.8,K.light);}}
  b.finish();const cars:THREE.Group[]=[];
  for(let i=0;i<(small?4:7);i++){
    const car=new THREE.Group();car.name=small?(i?'Little dragon passenger car':'Little dragon head car'):(i?'Flying dragon passenger car':'Flying dragon head car');root.add(car);cars.push(car);const cb=new Bricks(car);
    cb.box(0,0,0,2.2,.45,2.9,K.gold);cb.box(0,.45,0,1.9,.6,2.6,K.green);cb.box(0,1,-.9,1.8,.75,.25,K.red);a.person(cb,-.35,.85,0,i%2?K.red:K.blue);a.person(cb,.35,.85,0,i%2?K.blue:K.red);cb.box(0,1.1,.65,1.9,.12,.15,K.gold);
    if(i===0)addDragonFigure(cb.at(0,.7,.5),small?.37:.46);cb.finish();
  }
  markAnimated(...cars);
  return (time:number)=>cars.forEach((car,i)=>{const u=((time*speed-i*(small?.026:.009))%1+1)%1,p=track.getPointAt(u),t=track.getTangentAt(u),s=sideAt(u),up=V().crossVectors(t,s).normalize();car.position.copy(p);car.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(s,up,t));});
}

export function createKingdomRides() { return finishWork(prepareKingdomRides()); }

export function* prepareKingdomRides(){
  yield 0;
  const root=new THREE.Group();yield 0.11111111;
  root.name='Kingdom rides and railways';yield 0.22222222;
  const updates:((t:number)=>void)[]=[];
  yield 0.33333333;
  {
    const a=kingdomAssembly('Little dragon attraction'),{root:ride,b,slab,tower,roof,sign}=a;placeFeature(ride,'little',true);root.add(ride);
  // The small family coaster forms a compact loop around a ruined tower.
  slab('Little dragon planted ride base',[[154,78],[190,78],[197,90],[193,110],[178,115],[157,111],[151,97]],.08,.15,'#a1bd62');
  updates.push(addCoaster(a,'Little dragon green coaster',[
    V(161,2.7,84),V(174,2.7,84),V(187,3,85),V(192,4.7,94),V(187,5.4,105),V(174,4.2,109),V(158,3.1,105),V(155,3.5,94),V(161,5.2,90),V(173,6.5,91),V(183,5.6,97),V(177,3.6,103),V(165,2.8,101),V(157,2.7,91)
  ],.00003,true));
  const station=new THREE.Group();station.name='Little dragon open red roof station';station.position.set(174,0,84);ride.add(station);const sb=new Bricks(station);
  for(const side of [-1,1])sb.box(0,.32,side*2.6,31,2.1,2.2,K.light);
  for(const x of [-14,-7,0,7,14])for(const z of [-3.3,3.3])sb.box(x,2.42,z,.24,3.9,.24,K.brown);
  roof(sb,33,9,6.4,2.4,K.red);sb.finish();sign('小龙飞车',174,5.6,88.6,12,1.1,0,K.red);
  tower(174,98,2.4,9,false);addDragonFigure(b.at(174,10,98,Math.PI/2),.6,true);
  b.finish();}
  yield 0.44444444;
  {
  const a=kingdomAssembly('Flying dragon attraction');root.add(a.root);
  // Trace the long lift and three intertwined bends against the overview footprint.
  const dragonPoints=[
    [1047,359,7],[1020,327,7],[984,289,9],[957,239,13],[959,191,15],
    [989,171,14],[1025,183,12],[1019,217,10],[985,222,9],[956,203,11],
    [970,167,18],[1011,148,20],[1045,131,17],[1039,117,15],[1006,126,13],
    [974,161,16],[917,221,21],[861,285,10],[865,309,7],[915,285,7],
    [961,246,10],[1004,237,10],[1040,260,10],[1040,293,9],[1017,309,7],
    [968,312,7],[915,312,7],[887,295,6],[887,271,6],[909,267,6],
    [943,285,9],[970,295,11],[992,290,11],[989,273,10],[971,265,8],
    [957,274,7],[973,290,7],[1013,307,6],[1053,332,7],
  ];
  const [cx,cz]=KINGDOM_PLACEMENTS.castle.at;
  const railPoints=[V(cx+1,7,cz-27),V(cx-15,7,cz-27),...dragonPoints.map(([u,v,y])=>{const [x,z]=fromReference(u,v);return V(x,y,z);}),V(cx+9,7,cz-33),V(cx+11,7,cz-27)];
  updates.push(addCoaster(a,'Flying dragon castle coaster',railPoints,.000011));
  const platform=a.b.at(cx-2,0,cz-27);for(const side of [-1,1])platform.box(0,.32,side*2.7,27,6.4,2.1,K.stone);
  for(const x of [-12,-4,4,12])for(const z of [-3.4,3.4])platform.box(x,6.72,z,.25,4.2,.25,K.brown);
  a.roof(platform,29,9,11,2.3,K.blue);a.b.finish();
  }
  yield 0.55555556;
  {
  const a=kingdomAssembly('Climbing towers attraction'),{root:ride,b,slab,tower,person,sign}=a;placeFeature(ride,'towers',true);root.add(ride);
  // Three crenellated climbing towers have independently rising seats.
  slab('Climbing towers plaza',[[204,122],[225,122],[229,140],[210,145],[202,138]],.19,.13,K.cream);
  for(const [i,x,z,h]of[[0,209,130,16],[1,220,130,18],[2,215,139,17]]){
    tower(x,z,1.5,h,false);for(const side of [-1,1]){const seat=new THREE.Group();markAnimated(seat);seat.name=`Animated climbing seat ${i}-${side}`;seat.position.set(x+side*1.65,1,z);ride.add(seat);const q=new Bricks(seat);q.box(0,0,0,.95,.3,1.1,K.red);q.box(0,.3,-.4,.95,1.1,.2,K.red);person(q,0,.3,0,K.blue);q.finish();updates.push(t=>seat.position.y=1+(Math.sin(t*.0005+i+side)+1)*.5*(h-3));b.beam(V(x+side*1.65,1,z),V(x+side*1.65,h,z),.035,.035,K.brown);}
    for(const dx of [-1.1,1.1])a.flag(b,x+dx,h+1,z,K.gold);
  }
  sign('勇登高塔',214,2.3,147,12,1.5);
  b.finish();}
  yield 0.66666667;
  {
  const a=kingdomAssembly('Royal horse attraction'),{root:ride,b,slab,mesh,person}=a;root.add(ride);
  // Horse carts follow the kidney-shaped garden next to the timber arena.
  const horsePoints=[[807,512],[833,500],[863,508],[870,525],[857,538],[874,555],[867,568],[842,565],[823,546],[805,532]];
  const horseTrack=new THREE.CatmullRomCurve3(horsePoints.map(([u,v])=>{const [x,z]=fromReference(u,v);return V(x,.72,z);}),true,'catmullrom',.35);
  root.userData.horseTrackPoints=horseTrack.points.map(p=>p.toArray());
  slab('Royal jousting green ride garden',[[782,502],[828,489],[874,497],[886,537],[889,584],[847,594],[792,561]].map(([u,v])=>fromReference(u,v)),.15,.16,'#68a049');
  for(const side of [-1,1]){const ps=horseTrack.getSpacedPoints(240).map((p,i)=>p.addScaledVector(V().crossVectors(V(0,1,0),horseTrack.getTangentAt(i/240)).normalize(),side*.45));mesh('Royal jousting guide rail',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps,true),300,.065,5,true),'#a4ab85');}
  for(let i=0;i<5;i++){
    const horse=new THREE.Group();markAnimated(horse);horse.name=`Animated royal horse ${i}`;ride.add(horse);const q=new Bricks(horse);q.box(0,0,0,1.2,.5,2.2,i%2?K.blue:K.red);q.box(0,.6,.5,.55,.55,1.2,K.cream);q.box(0,.9,1,.55,.8,.55,K.brown);person(q,0,.65,0,K.gold);q.finish();updates.push(t=>{const u=(t*.000015+i*.2)%1,p=horseTrack.getPointAt(u);horse.position.copy(p);horse.rotation.y=Math.atan2(horseTrack.getTangentAt(u).x,horseTrack.getTangentAt(u).z);});
  }
  b.finish();}
  yield 0.77777778;
  {
  const a=kingdomAssembly('Wizard flyers attraction'),{root:ride,b,person,sign}=a;placeFeature(ride,'wizard',true);root.add(ride);
  // Blue semicircular canopy surrounds the wizard's rotating wooden aircraft.
  b.cylinder(211,.32,221,12,.2,K.cream);
  for(let i=0;i<14;i++){const a=-Math.PI*.65+i*Math.PI*1.3/13,p=b.at(211+Math.sin(a)*11,.52,221+Math.cos(a)*11,a);p.box(0,0,0,3.2,3.1,.3,K.light);p.box(0,3.1,-.3,3.4,.27,4.2,K.blue);if(i%2===0)p.box(-1.5,0,-1.9,.18,3.2,.18,K.brown);}
  b.cylinder(211,.52,221,1.2,4,K.brown);const spinner=new THREE.Group();spinner.name='Animated wizard flying machines';spinner.position.set(211,0,221);ride.add(spinner);const wb=new Bricks(spinner);
  for(let i=0;i<6;i++){const p=wb.at(0,0,0,i*Math.PI/3);p.beam(V(0,4.2,0),V(0,2.5,7),.3,.35,K.wood);p.box(0,2,7,1.4,.6,2.5,K.brown);p.box(0,2.5,6.7,3.6,.15,1,K.blue);person(p,0,2.65,7,K.gold);}
  wb.finish();markAnimated(spinner);updates.push(t=>spinner.rotation.y=t*.00015);sign('巫师飞行器',211,3.8,234,13,1.5);
  b.finish();}
  yield 0.88888889;
  return {world:root,update:(t:number)=>updates.forEach(f=>f(t))};
}
