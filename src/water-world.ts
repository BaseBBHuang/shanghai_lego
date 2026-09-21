import { finishWork, buildSection } from './loading-work';
import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { prepareHeartlakeWaterfront } from './heartlake-waterfront';
import { prepareHeartlakeSplash } from './heartlake-splash';
import { CITY_LAYOUT, HEARTLAKE_OFFSET, HEARTLAKE_RAILWAY, STATION_HEARTLAKE_ROAD, stationRoadHeight, heartlakePoint } from './layout';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={white:'#fff8e1',cream:'#f2e9d0',water:'#39b5de',aqua:'#86dbe7',blue:'#137fc3',navy:'#255587',pink:'#e784c1',purple:'#9366bb',roof:'#d4c3e6',yellow:'#f4cf45',red:'#e74a3c',green:'#67a748',grass:'#86b853'};
export const WATER_WORLD={center:heartlakePoint(0,3,0),flight:heartlakePoint(-43,3,8),boats:heartlakePoint(-4,3,32),swings:heartlakePoint(44,5,44),splash:heartlakePoint(42,5,-28),splashVillage:heartlakePoint(43,4,-7),blueHall:heartlakePoint(44,4,21),waterfront:heartlakePoint(4,3,41),shops:heartlakePoint(4,5,1),skyline:heartlakePoint(-2,6,66)} as const;

/** Reference-map district: flight academy, pastel street, splash towers and lake rides. */
export function createWaterWorld() { return finishWork(prepareWaterWorld()); }

export function* prepareWaterWorld(){
  yield 0;
  const world=new THREE.Group();yield 0.01298701;
  world.name='Heartlake City and flight academy';yield 0.02597403;
  world.position.set(...heartlakePoint(0,CITY_LAYOUT.origin[1],0));
  yield 0.03896104;
  world.rotation.y=CITY_LAYOUT.yaw;yield 0.05194805;
  world.scale.set(CITY_LAYOUT.scale,1,CITY_LAYOUT.scale);
  yield 0.06493506;
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
  yield 0.07792208;
  const moving:{object:THREE.Group;speed:number}[]=[];
  function mesh(name:string,geometry:THREE.BufferGeometry,color:string,x=0,y=0,z=0,parent=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.62}));
    const o=new THREE.Mesh(geometry,materials.get(color)!);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
  }
  function slab(name:string,outline:number[][],y:number,height:number,color:string,parent=world){
    const shape=new THREE.Shape();outline.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    const geo=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false});geo.rotateX(-Math.PI/2);return mesh(name,geo,color,0,y,0,parent);
  }
  function group(name:string,x:number,z:number){const g=new THREE.Group();g.name=name;g.position.set(x,0,z);world.add(g);return g;}
  function oval(name:string,x:number,z:number,rx:number,rz:number,y:number,color:string){
    const o=mesh(name,new THREE.CylinderGeometry(1,1,.12,64),color,x,y,z);o.scale.set(rx,1,rz);return o;
  }
  function tube(name:string,points:THREE.Vector3[],radius:number,color:string,parent=world){return mesh(name,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),70,radius,10,false),color,0,0,0,parent);}
  function path(name:string,points:number[][],width:number,color:string,y=.25){
    const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z))),outline:number[][]=[];
    for(const side of [-1,1])for(let i=0;i<=100;i++){const t=side<0?i/100:1-i/100,p=curve.getPoint(t),n=curve.getTangent(t);outline.push([p.x+n.z*width/2*side,p.z-n.x*width/2*side]);}
    slab(name,outline,y,.05,color);return curve;
  }
  function person(x:number,z:number,y=.4,parent=b,shirt=C.pink){
    parent.visitor(x, y, z, shirt);
  }
  function palm(x:number,z:number,scale=1){
    if(overlapsConnectingRoad(x,z,.5)||waterfront.obstructsLandscape(x,z,1)||splashVillage.obstructsLandscape(x,z,1))return;
    const trunk=new Bricks(world).at(x,.25,z,0,scale);trunk.cylinder(0,0,0,.2,5.8,'#ae9865');trunk.finish();
    for(let i=0;i<8;i++){const a=i*Math.PI/4,p=[V(x,6*scale,z),V(x+Math.cos(a)*1.6*scale,6.5*scale,z+Math.sin(a)*1.6*scale),V(x+Math.cos(a)*3*scale,4.9*scale,z+Math.sin(a)*3*scale)];
      const leaf=tube('Arched palm frond',p,.3*scale,i%2?'#319452':'#58a64b');leaf.scale.y=1;
    }
  }
  yield 0.09090909;
  const foliage:{p:THREE.Vector3;s:THREE.Vector3;color:THREE.Color}[]=[];
  function tree(x:number,z:number,s=1,conifer=false){
    if(overlapsConnectingRoad(x,z,2*s)||waterfront.obstructsLandscape(x,z,2*s)||splashVillage.obstructsLandscape(x,z,2*s))return;
    b.cylinder(x,.1,z,.15*s,2.6*s,'#a99968');
    for(let i=0;i<(conifer?5:7);i++){
      const a=i*2.4,r=conifer?1.3-i*.2:1.25,dx=conifer?0:Math.cos(a)*.75,dz=conifer?0:Math.sin(a)*.75;
      foliage.push({p:V(x+dx*s,(conifer?2.6+i*.55:3.2+(i%3)*.55)*s,z+dz*s),s:V(r*s,r*s*1.3,r*s),color:new THREE.Color(i%2?'#8cbd55':'#6ca947')});
    }
  }
  function parasol(x:number,z:number,color=C.pink){
    b.cylinder(x,.3,z,.055,2.8,C.white);const umbrella=mesh('Poolside parasol',new THREE.ConeGeometry(1.2,.5,8),color,x,3.2,z);umbrella.rotation.y=Math.PI/8;
    b.box(x,.34,z,.8,.25,.8,C.white);
  }
  yield 0.1038961;
  slab('District landscaped base',[[-60.8,-53],[48,-54],[63,-39],[64,39],[51,54],[-4,58],[-36,80],[-58,76],[-60.8,61]],-.2,.32,C.grass);
  // Own the whole connection here so neither district can stop short of the other.
  yield 0.11688312;
  const connection=new THREE.CatmullRomCurve3(STATION_HEARTLAKE_ROAD.points.map(([x,z])=>V(x-HEARTLAKE_OFFSET.x,0,z-HEARTLAKE_OFFSET.z)),false,'catmullrom',.16);
  yield 0.12987013;
  connection.arcLengthDivisions=800;
  yield 0.14285714;
  const connectionPoints=connection.getSpacedPoints(200);
  function overlapsConnectingRoad(x:number,z:number,padding:number){
    return connectionPoints.some((a,i)=>{
      if(i===0)return false;
      const p=connectionPoints[i-1],dx=a.x-p.x,dz=a.z-p.z;
      const t=THREE.MathUtils.clamp(((x-p.x)*dx+(z-p.z)*dz)/(dx*dx+dz*dz),0,1);
      return Math.hypot(x-p.x-t*dx,z-p.z-t*dz)<STATION_HEARTLAKE_ROAD.pavementWidth/2+padding;
    });
  }
  function connectionSurface(name:string,width:number,offset:number,color:string){
    const vertices:number[]=[],indices:number[]=[],columns=12,stride=columns+1;
    for(let i=0;i<=400;i++){
      const u=i/400,p=connection.getPointAt(u),t=connection.getTangentAt(u);
      for(let j=0;j<=columns;j++){
        const side=j/columns-.5,x=p.x+t.z*width*side,z=p.z-t.x*width*side;
        vertices.push(x,stationRoadHeight(x+HEARTLAKE_OFFSET.x)+offset,z);
        if(i<400&&j<columns){const a=i*stride+j;indices.push(a,a+stride,a+1,a+1,a+stride,a+stride+1);}
      }
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    const surface=mesh(name,geometry,color);surface.material.side=THREE.DoubleSide;surface.material.shadowSide=THREE.BackSide;
    return surface;
  }
  yield 0.15584416;
  connectionSurface('Station Heartlake continuous pavement',STATION_HEARTLAKE_ROAD.pavementWidth,-.03,C.white);
  yield 0.16883117;
  connectionSurface('Station Heartlake continuous road',STATION_HEARTLAKE_ROAD.width,0,'#aaa99b');
  yield 0.18181818;
  for(let i=0,n=Math.ceil(connection.getLength()/1.75);i<n;i++){yield 0.18181818;
    const a=connection.getPointAt(i/n),c=connection.getPointAt(Math.min(1,(i+.4)/n));
    if(Math.abs(a.x+HEARTLAKE_OFFSET.x-STATION_HEARTLAKE_ROAD.crossingX)<2)continue;
    a.y=stationRoadHeight(a.x+HEARTLAKE_OFFSET.x)+.012;c.y=stationRoadHeight(c.x+HEARTLAKE_OFFSET.x)+.012;
    b.beam(a,c,.022,.075,C.white);
  }
  // Flush crossing panels cover the sleepers, leaving both running rails visible.
  yield 0.19480519;
  const crossingX=STATION_HEARTLAKE_ROAD.crossingX-HEARTLAKE_OFFSET.x,crossingZ=STATION_HEARTLAKE_ROAD.crossingZ-HEARTLAKE_OFFSET.z;
  yield 0.20779221;
  for(const [dx,width]of[[-1.14,.94],[0,.94],[1.14,.94]]){yield 0.20779221;b.box(crossingX+dx,.44,crossingZ,width,.065,9.5,'#dfdfd1');}
  yield 0.22077922;
  const waterfront=(yield* buildSection(prepareHeartlakeWaterfront(),0.22077922,0.23376623));yield 0.23376623;
  world.add(waterfront.world);
  yield 0.24675325;
  const splashVillage=(yield* buildSection(prepareHeartlakeSplash(),0.24675325,0.25974026));yield 0.25974026;
  world.add(splashVillage.world);

  // The roof follows the reference's stepped, open queue canopy beside a taller white pavilion.
  yield 0.27272727;
  const flight=group('Junior flight academy buildings',-43,16),f=new Bricks(flight);
  yield 0.28571429;
  const queue=[[-14,-3],[-7,-3],[-7,-1],[0,-1],[0,-4],[4,-4],[4,3],[-1,3],[-1,5],[-8,5],[-8,3],[-14,3]];
  yield 0.2987013;
  slab('Flight academy queue paving',queue,.25,.17,C.white,flight);
  yield 0.31168831;
  slab('Flight academy zigzag blue roof',queue,3.25,.2,C.navy,flight);
  yield 0.32467532;
  slab('Flight academy zigzag lilac roof inset',queue.map(([x,z])=>[-5+(x+5)*.976,z*.94]),3.45,.055,C.roof,flight);
  yield 0.33766234;
  queue.forEach(([x,z],i)=>{
    const [nx,nz]=queue[(i+1)%queue.length];f.beam(V(x,3.65,z),V(nx,3.65,nz),.09,.15,C.yellow);
    f.box(x,.42,z,.13,2.83,.13,C.navy);f.box(x,.42,z,.26,.2,.26,C.white);
  });
  yield 0.35064935;
  for(const z of [-.8,1.2]){yield 0.35064935;
    f.box(-6,.45,z,13,.08,.1,C.navy);f.box(-6,1.5,z,13,.08,.1,C.navy);
    for(let i=0;i<10;i++)f.box(-12+i*1.3,.45,z,.065,1.05,.065,C.white);
  }
  yield 0.36363636;
  const x=7,z=-5,w=10,d=9;
  yield 0.37662338;
  f.box(x,.3,z,w,5.4,d,C.white);yield 0.38961039;
  f.box(x,5.7,z,w+.7,.2,d+.7,C.navy);yield 0.4025974;
  f.box(x,5.9,z,w,.1,d,C.roof);
  yield 0.41558442;
  for(const side of [-1,1]){yield 0.41558442;
    f.box(x,6,z+side*d/2,w+.5,.28,.18,C.white);f.box(x+side*w/2,6,z,.18,.28,d+.5,C.white);
  }
  yield 0.42857143;
  for(let i=0;i<4;i++){yield 0.42857143;
    const dx=x-3.6+i*2.4;f.box(dx,.75,z+d/2+.08,2.05,3.1,.16,C.navy);f.box(dx,.98,z+d/2+.18,1.65,2.66,.055,C.aqua);
    f.box(dx,3.9,z+d/2+.15,2.1,.35,.5,C.yellow);f.box(dx,1,z-d/2-.08,1.8,2.7,.14,C.aqua);
  }
  yield 0.44155844;
  for(const dz of [-8,-5,-2]){yield 0.44155844;f.box(12.06,1,dz,.12,3.1,1.7,C.aqua);f.box(12.15,.6,dz,.1,.2,2.1,C.navy);}
  yield 0.45454545;
  f.box(7,4.4,-.34,8,.75,.18,C.navy);yield 0.46753247;
  f.box(3.7,6.1,-7.6,1.2,.55,1.3,'#8e9b99');
  yield 0.48051948;
  f.box(-9,2.3,3.1,5,.68,.1,C.navy);yield 0.49350649;
  f.box(-9,2.44,3.17,3.9,.24,.035,C.white);
  yield 0.50649351;
  for(const [px,pz]of[[-10,1],[-6,0],[-3,1]]){yield 0.50649351;person(px,pz,.42,f,C.yellow);}
  yield 0.51948052;
  f.finish();
  yield 0.53246753;
  const flights=group('Junior flight academy rotating airplanes',-46,-1),fb=new Bricks(flights);
  yield 0.54545455;
  oval('Flight ride circular lawn',-46,-1,10,9,.3,'#b6d15d');
  yield 0.55844156;
  for(const radius of [8,9.4]){yield 0.55844156;const ring=mesh('Flight ride white perimeter',new THREE.TorusGeometry(radius,.08,6,80),C.white,-46,.45,-1);ring.rotation.x=-Math.PI/2;}
  yield 0.57142857;
  fb.cylinder(0,.4,0,1.2,3.1,C.white);yield 0.58441558;
  fb.cylinder(0,3.5,0,1.5,.3,C.white);yield 0.5974026;
  fb.cylinder(0,3.8,0,1.2,.35,'#c2c5be');yield 0.61038961;
  fb.cylinder(0,4.15,0,1.35,.25,C.white);
  yield 0.62337662;
  for(let i=0;i<6;i++){yield 0.62337662;
    const a=i*Math.PI/3,x=Math.cos(a)*6.4,z=Math.sin(a)*6.4;
    fb.beam(V(0,2.2,0),V(x,1.7,z),.18,.18,C.white);fb.beam(V(0,3,0),V(x,1.7,z),.08,.08,C.white);
    const p=fb.at(x,1.3,z,-a),color=[C.red,C.green,C.blue,C.yellow,C.blue,C.yellow][i];
    p.box(0,0,0,1.05,.55,2.8,color);p.box(0,.15,.1,3.9,.2,.8,color);p.box(0,.23,-1.1,1.9,.17,.55,color);
    p.box(0,.35,-1.05,.14,.95,.65,color);p.box(0,.55,0,.8,.12,.9,C.navy);p.box(0,.6,.53,.8,.42,.08,C.aqua);
    p.cylinder(0,.7,-1.1,.13,.4,C.yellow);p.box(0,.38,1.47,1.1,.12,.08,C.white);person(0,0,.5,p,C.white);
  }
  yield 0.63636364;
  fb.finish();yield 0.64935065;
  moving.push({object:flights,speed:.00018});

  // Full perimeter railway, with moving red and yellow coaches.
  // The west straight is the station track at city-local x=94; one loop serves both districts.
  yield 0.66233766;
  const railway=new THREE.CatmullRomCurve3(HEARTLAKE_RAILWAY.map(([x,z])=>V(x,0,z)),true,'catmullrom',.32);yield 0.67532468;
  railway.arcLengthDivisions=1000;
  yield 0.68831169;
  const bedVertices:number[]=[],bedIndices:number[]=[];
  yield 0.7012987;
  for(let i=0;i<=600;i++){yield 0.7012987;
    const p=railway.getPointAt(i/600),t=railway.getTangentAt(i/600);
    for(const side of [-1,1])bedVertices.push(p.x+t.z*.94*side,.285,p.z-t.x*.94*side);
    if(i<600){const k=i*2;bedIndices.push(k,k+2,k+1,k+1,k+2,k+3);}
  }
  yield 0.71428571;
  const bedGeometry=new THREE.BufferGeometry();yield 0.72727273;
  bedGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bedVertices,3));yield 0.74025974;
  bedGeometry.setIndex(bedIndices);yield 0.75324675;
  bedGeometry.computeVertexNormals();
  yield 0.76623377;
  mesh('Continuous green railway trackbed',bedGeometry,'#3b8260');
  yield 0.77922078;
  for(let i=0;i<420;i++){yield 0.77922078;
    const u=i/420,p=railway.getPointAt(u),q=railway.getPointAt((i+1)/420),t=railway.getTangentAt(u),n=V(t.z,0,-t.x);
    const tie=b.at(p.x,.32,p.z,Math.atan2(t.x,t.z));tie.box(0,0,0,1.5,.1,.16,C.cream);
    for(const side of [-1,1]){const a=p.clone().addScaledVector(n,side*.58),c=q.clone().addScaledVector(n,side*.58);a.y=c.y=.48;b.beam(a,c,.075,.075,'#477c63');}
  }
  yield 0.79220779;
  const trains:THREE.Group[]=[];
  yield 0.80519481;
  for(let i=0;i<5;i++){yield 0.80519481;
    const g=group(i===0?'Railway locomotive':'Railway coach',0,0),t=new Bricks(g);t.box(0,.6,0,1.7,.3,3.2,C.green);t.box(0,.9,0,1.65,1.25,2.9,C.red);
    for(const x of [-.9,.9])for(const z of [-.9,.9]){const wheel=mesh('Train wheel',new THREE.CylinderGeometry(.33,.33,.14,12),C.navy,x,.55,z,g);wheel.rotation.z=Math.PI/2;}
    if(i===0){t.box(0,2.15,-.6,1.8,.2,1.8,C.red);t.cylinder(0,1.9,1,.25,.7,C.navy);}else{for(const x of [-.84,.84])for(const z of [-.8,0,.8])t.box(x,1.2,z,.08,.72,.57,C.blue);t.box(0,2.15,0,1.9,.2,3.1,C.yellow);}t.finish();trains.push(g);
  }
  // Woodland occupies the large quiet area behind the pastel street.
  yield 0.81818182;
  for(let row=0;row<7;row++){yield 0.81818182;for(let col=0;col<6;col++){
    const x=-53+col*4.25+Math.sin(row*3+col)*.8,z=37+row*4+Math.cos(col*2+row)*.8;
    tree(x,z,.85+((row*7+col*3)%5)*.1,(row+col)%4===0);
  }}
  yield 0.83116883;
  for(let row=0;row<6;row++){yield 0.83116883;for(let col=0;col<12;col++){
    const x=-54+col*5.7+(row%2)*1.2,z=-42+row*4.8;
    if(x>20||Math.hypot(x+46,z+1)<13)continue;tree(x,z,.8+((col*7+row)%5)*.1,(col+row)%4===0);
  }}
  yield 0.84415584;
  for(const [x,z]of[[-55,26],[-30,4],[-24,8],[13,4],[20,-9],[55,-41],[26,38],[19,47],[-28,39],[-36,36],[56,35]]){yield 0.84415584;palm(x,z,.9);}
  yield 0.85714286;
  for(let i=0;i<20;i++){yield 0.85714286;const x=-46+(i*13%65),z=12+(i*7%6);person(x,z,.4,b,[C.pink,C.blue,C.yellow][i%3]);}
  yield 0.87012987;
  for(let i=0;i<16;i++){yield 0.87012987;
    const x=-54+(i*11%65),z=31+(i*7%17);
    if(x> -27&&z<46)continue;tree(x,z,.9+(i%3)*.12,i%3===0);
  }
  yield 0.88311688;
  const leaves=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.9}),foliage.length);
  yield 0.8961039;
  foliage.forEach(({p,s,color},i)=>{leaves.setMatrixAt(i,new THREE.Matrix4().compose(p,new THREE.Quaternion(),s));leaves.setColorAt(i,color);});yield 0.90909091;
  leaves.name='Clustered woodland canopy';yield 0.92207792;
  leaves.castShadow=true;yield 0.93506494;
  leaves.receiveShadow=true;yield 0.94805195;
  world.add(leaves);
  yield 0.96103896;
  b.finish();
  yield 0.97402597;
  markAnimated(...trains, ...moving.map(item => item.object));
  yield 0.98701299;
  return {world,update:(time:number)=>{
    waterfront.update(time);splashVillage.update(time);
    moving.forEach(({object,speed})=>object.rotation.y=time*speed);
    trains.forEach((g,i)=>{const u=((.927+time*.000014-i*3.7/railway.getLength())%1+1)%1,p=railway.getPointAt(u),t=railway.getTangentAt(u);g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(t.x,t.z);});
  }};
}
