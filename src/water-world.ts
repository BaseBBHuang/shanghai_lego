import * as THREE from 'three';
import { Bricks } from './bricks';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={white:'#fff8e1',cream:'#f2e9d0',water:'#39b5de',aqua:'#86dbe7',blue:'#137fc3',navy:'#255587',pink:'#e784c1',purple:'#9366bb',roof:'#d4c3e6',yellow:'#f4cf45',red:'#e74a3c',green:'#67a748',grass:'#86b853'};
export const WATER_WORLD={center:[-166,3,-195],flight:[-205,3,-174],boats:[-168,3,-163],swings:[-123,5,-163],splash:[-124,4,-219]} as const;

/** Reference-map district: flight academy, pastel street, splash towers and lake rides. */
export function createWaterWorld(){
  const world=new THREE.Group();world.name='Heartlake City and flight academy';world.position.set(-166,.6,-195);
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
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
    parent.box(x,y,z,.42,.6,.38,C.navy);parent.box(x,y+.6,z,.7,.65,.45,shirt);parent.cylinder(x,y+1.25,z,.24,.4,'#f6d669');
  }
  function palm(x:number,z:number,scale=1){
    const trunk=new Bricks(world).at(x,.25,z,0,scale);trunk.cylinder(0,0,0,.2,5.8,'#ae9865');trunk.finish();
    for(let i=0;i<8;i++){const a=i*Math.PI/4,p=[V(x,6*scale,z),V(x+Math.cos(a)*1.6*scale,6.5*scale,z+Math.sin(a)*1.6*scale),V(x+Math.cos(a)*3*scale,4.9*scale,z+Math.sin(a)*3*scale)];
      const leaf=tube('Arched palm frond',p,.3*scale,i%2?'#319452':'#58a64b');leaf.scale.y=1;
    }
  }
  const foliage:{p:THREE.Vector3;s:THREE.Vector3;color:THREE.Color}[]=[];
  function tree(x:number,z:number,s=1,conifer=false){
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
  slab('District landscaped base',[[-64,-53],[48,-54],[63,-39],[64,39],[51,54],[-50,56],[-64,42]],-.2,.32,C.grass);
  path('Main cream pedestrian boulevard',[[-57,28],[-38,19],[-12,14],[18,11],[29,-4],[32,-26],[39,-43]],9,C.white);
  path('Heartlake promenade',[[18,11],[24,26],[29,43],[49,47]],8,C.white);
  path('Lake western promenade',[[-12,14],[-23,29],[-22,43],[-9,48],[14,46]],5,C.white);

  // L-shaped lilac roof and narrow, individually coloured street facades.
  const shop=group('Heartlake pastel L shaped building',-7,1),s=new Bricks(shop);
  const footprint=[[-17,-8],[-4,-8],[-4,-15],[10,-15],[10,7],[-17,7]];
  slab('Pastel building walls',footprint,.25,7.5,'#a780bd',shop);
  slab('Lilac L roof coping',footprint,7.75,.32,C.purple,shop);
  slab('Lilac L roof inset',footprint.map(([x,z])=>[x*.97,z*.97]),8.07,.12,C.roof,shop);
  footprint.forEach(([x,z],i)=>{const [nx,nz]=footprint[(i+1)%footprint.length];s.beam(V(x,8.35,z),V(nx,8.35,nz),.18,.3,C.purple);s.cylinder(x,8.2,z,.17,.5,C.yellow);});
  for(const z of [-12,-8,-4,0,4])for(const y of [1,4]){s.box(10.09,y,z,.15,1.8,2.1,C.yellow);s.box(10.19,y+.18,z,.05,1.45,1.7,C.aqua);}
  for(const [i,color]of[C.yellow,'#ec876d','#68cbb8',C.pink,C.blue].entries()){
    const x=-14+i*5;s.box(x,.3,7.12,4.85,6.9,.4,color);s.box(x,.3,7.4,.3,7.5,.55,C.purple);
    for(const y of [1,4]){s.box(x,y,7.4,3.6,2,.18,C.white);s.box(x,y+.2,7.51,3.1,1.55,.06,C.aqua);s.box(x,y+.2,7.56,.12,1.55,.035,color);}
    s.box(x,3.5,7.6,4.6,.35,.8,C.yellow);
  }
  s.box(-19,.25,2,4,5,8,C.yellow);s.box(-19,5.25,2,4.6,.22,8.5,C.roof);
  for(let i=0;i<10;i++)s.box(-20.8+i*.4,3.5,7, .25,.16,2,i%2?C.pink:C.purple);
  for(const [x,z]of[[-10,-2],[4,-8]]){s.box(x,8.2,z,1.1,.3,1.8,'#b7d8cb');s.box(x,8.5,z,.3,.25,1.8,C.white);}
  // Large flower medallion and the tall purple accent of the corner facade.
  s.box(8,1,7.65,2,7.5,.35,C.green);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh('Facade flower petal',new THREE.SphereGeometry(.6,10,8),C.pink,8+Math.cos(a)*.7,5.9+Math.sin(a)*.7,7.94,shop);}
  mesh('Facade flower centre',new THREE.SphereGeometry(.45,12,8),C.yellow,8,5.9,8.15,shop);s.finish();

  // Low white-and-blue flight academy frontage, with the rotary ride behind it.
  const flight=group('Junior flight academy buildings',-43,16),f=new Bricks(flight);
  for(const [x,z,w,d]of[[-7,0,12,6],[6,-4,10,9]]){
    f.box(x,.3,z,w,4.2,d,C.white);f.box(x,4.5,z,w+.7,.28,d+.7,C.navy);f.box(x,4.78,z,w,.14,d,C.roof);
    for(let i=0;i<3;i++){const dx=x+(i-1)*w/3;f.box(dx,.8,z+d/2+.06,w/3-.6,2.5,.12,C.aqua);f.box(dx,3.4,z+d/2+.18,w/3,.35,.4,C.navy);}
    f.box(x,4.94,z-d/2+.25,w,.35,.22,C.white);
    f.box(x,3.55,z+d/2+.22,w-.7,.55,.15,C.navy);
  }
  slab('Flight academy zigzag connector',[[-12,3],[-7,3],[-7,6],[0,6],[0,3],[4,3],[4,9],[-12,9]],.3,.22,C.roof,flight);f.finish();
  const flights=group('Junior flight academy rotating airplanes',-46,-1),fb=new Bricks(flights);
  oval('Flight ride circular lawn',-46,-1,10,9,.3,'#b6d15d');
  for(const radius of [8,9.4]){const ring=mesh('Flight ride white perimeter',new THREE.TorusGeometry(radius,.08,6,80),C.white,-46,.45,-1);ring.rotation.x=-Math.PI/2;}
  fb.cylinder(0,.4,0,1.2,3.1,C.white);fb.cylinder(0,3.5,0,1.7,.5,C.white);
  for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*6.4,z=Math.sin(a)*6.4;fb.beam(V(0,2.2,0),V(x,1.7,z),.18,.18,C.white);const p=fb.at(x,1.3,z,-a),color=[C.red,C.blue,C.yellow][i%3];p.box(0,0,0,.85,.8,2.4,color);p.box(0,.25,0,3.2,.18,.7,color);p.box(0,.55,-.9,1.4,.18,.5,C.yellow);person(0,0,.6,p,C.white);}
  fb.finish();moving.push({object:flights,speed:.00018});

  // Three connected elevated splash towers with striped gable roofs.
  oval('Splash lagoon white coping',43,-29,16,18,.32,C.white);oval('Splash lagoon shallow water',43,-29,15.3,17.3,.43,C.aqua);
  const towers=[{x:36,z:-36,y:9,color:C.pink},{x:34,z:-23,y:5,color:C.blue},{x:49,z:-22,y:5.8,color:C.yellow}];
  for(const {x,z,y,color}of towers){
    const t=b.at(x,0,z);for(const dx of [-2,2])for(const dz of [-1.7,1.7])t.box(dx,.4,dz,.18,y,.18,C.yellow);
    t.box(0,y,0,5,.28,4.5,C.white);
    for(const dx of [-2.2,2.2]){t.box(dx,y+.28,0,.12,1.5,4.5,C.white);t.box(dx,y+1.8,0,.2,.15,4.5,C.yellow);}
    for(const dx of [-1.8,1.8])for(const dz of [-1.5,1.5])t.box(dx,y+.3,dz,.18,3,.18,C.yellow);
    for(const side of [-1,1]){
      const roof=mesh('Splash tower pitched roof',new THREE.BoxGeometry(3,.22,4.7),color,x+side*1.2,y+4,z);roof.rotation.z=-side*.55;
      for(let k=0;k<5;k++){const tile=mesh('Splash roof striped valance',new THREE.BoxGeometry(.48,.17,.9),k%2?color:C.white,x+side*1.2,y+3.8,z+2.35);tile.rotation.z=-side*.55;tile.position.x=x-2.1+k*1.05;}
    }
    for(let i=0;i<10;i++)t.box(0,.4+(y-.4)*i/10,7-i*.52,3,.22,.6,i%2?C.yellow:C.white);
  }
  b.beam(V(34,5,-23),V(49,5.8,-22),.3,2.4,C.white);
  for(let i=0;i<16;i++)for(const side of [-1,1])b.box(34+i,5+i*.053,-22.5+side*1.15,.1,1.2,.1,C.yellow);
  b.beam(V(36,9,-36),V(34,5,-23),.3,2.5,C.white);
  // The looping teal tube and two open racing slides are separate from the tower stairs.
  tube('Tall looping teal waterslide',[V(34,9.5,-36),V(26,9,-40),V(25,8,-47),V(32,7,-47),V(34,6,-42),V(28,5,-40),V(23,3,-32),V(27,1,-27)],.65,'#29aea8');
  tube('Yellow tower teal slide',[V(51,6,-22),V(56,5,-23),V(57,3,-17),V(54,.9,-12)],.65,'#29aea8');
  for(let i=0;i<2;i++)tube('Open blue racing slide',[V(33+i*1.3,5,-21),V(33+i*1.3,3,-17),V(37+i*1.3,1,-13)],.65,C.blue);
  const spray=new THREE.MeshBasicMaterial({color:'#e5fcff',transparent:true,opacity:.55});
  for(let i=0;i<14;i++){const x=35+(i%4)*.6,z=-37+Math.floor(i/4)*.6;const curve=new THREE.QuadraticBezierCurve3(V(x,13,z),V(x+2,9,z+2),V(x+1,.7,z+3));const o=new THREE.Mesh(new THREE.TubeGeometry(curve,20,.045,5,false),spray);world.add(o);}
  const bucket=mesh('Splash tipping bucket',new THREE.CylinderGeometry(1.2,.8,2,16),C.blue,36,12.3,-36);bucket.rotation.z=-.5;
  for(const [x,z]of[[30,-9],[34,-6],[42,-8],[53,-10],[56,-17],[29,-18]])parasol(x,z);
  for(let i=0;i<12;i++)person(33+(i*7%20),-19+(i*3%9),.6,b,[C.pink,C.yellow,C.red][i%3]);
  oval('Small oval splash pool coping',47,-1,5.5,9,.3,C.white);oval('Small oval splash pool',47,-1,4.8,8.3,.43,C.aqua);
  for(const x of [45,49]){b.box(x,.5,-2,.3,2.2,.3,C.yellow);b.beam(V(x,2.7,-2),V(x,2.7,2),.2,.2,C.green);}
  oval('Little paddling pool rim',32,1,4.8,6.8,.3,C.white);oval('Little paddling pool',32,1,4.2,6.2,.43,C.aqua);
  parasol(39,5,C.purple);parasol(52,5,C.purple);

  const blueHall=group('Heartlake blue hall and round corner turret',46,18),h=new Bricks(blueHall);
  h.box(0,.3,0,16,4.8,12,C.blue);h.box(0,5.1,0,16.7,.25,12.7,C.aqua);h.box(0,5.35,0,15.6,.12,11.6,C.roof);
  for(const x of [-6,-3,0,3,6]){h.box(x,1.2,6.04,1.6,1.5,.12,C.navy);h.box(x,1.4,6.12,1.25,1.1,.04,C.aqua);}
  for(const x of [-5,0,5])for(const z of [-3,1,4])h.box(x,5.47,z,.35,.13,.8,'#b7c2df');
  h.box(-9,.3,0,3.5,3,7,'#42aa86');h.box(-9,3.3,0,4,.3,7.5,C.green);
  for(let i=0;i<3;i++){h.cylinder(-7,.3+i*2,-5,2.1,1.8,i%2?C.white:C.aqua);h.cylinder(-7,2.1+i*2,-5,2.4,.25,C.green);}
  mesh('Round turret green cap',new THREE.ConeGeometry(2.6,1.8,24),C.green,-7,7.2,-5,blueHall);h.finish();
  const kiosk=b.at(14,.3,25);kiosk.box(0,0,0,8,3.2,5,'#acd469');kiosk.box(0,3.2,0,8.7,.25,5.7,C.pink);kiosk.box(0,3.45,0,7.8,.12,4.8,C.aqua);for(const x of [-2.6,0,2.6])kiosk.box(x,.3,2.55,1.5,1.8,.12,C.purple);

  // Twin motorboat basins and the characteristic red-white fan canopies.
  const lakeOutline=[[-22,25],[-15,20],[-4,22],[3,19],[13,22],[19,29],[17,37],[11,42],[1,43],[-9,46],[-20,42],[-24,34]];
  slab('Motorboat lagoon white border',lakeOutline,.25,.15,C.white);slab('Motorboat lagoon water',lakeOutline.map(([x,z])=>[x*.96,32+(z-32)*.94]),.41,.08,C.water);
  function fanRoof(cx:number,cz:number,r:number,start:number,end:number,y:number){
    for(let i=0;i<22;i++){
      const a=start+(end-start)*i/22,n=start+(end-start)*(i+1)/22,inner=r-2.8;
      slab('Red white curved walkway canopy',[[cx+Math.cos(a)*inner,cz+Math.sin(a)*inner],[cx+Math.cos(a)*r,cz+Math.sin(a)*r],[cx+Math.cos(n)*r,cz+Math.sin(n)*r],[cx+Math.cos(n)*inner,cz+Math.sin(n)*inner]],y,.12,i%2?C.white:C.red);
      if(i%3===0)for(const radius of [inner,r])b.box(cx+Math.cos(a)*radius,y-3,cz+Math.sin(a)*radius,.12,3,.12,C.white);
    }
  }
  for(const [cx,cz]of[[-13,30],[5,31]]){
    const platform=group('Motorboat rotating platform',cx,cz),p=new Bricks(platform);
    p.cylinder(0,.5,0,2.4,.45,C.white);p.cylinder(0,.95,0,.45,2.8,C.yellow);
    const ring=mesh('Motorboat circular white wake',new THREE.TorusGeometry(5.6,.055,5,80),'#c4edf4',cx,.52,cz);ring.rotation.x=-Math.PI/2;
    for(let i=0;i<4;i++){const a=i*Math.PI/2,x=Math.cos(a)*5,z=Math.sin(a)*5;p.beam(V(0,.65,0),V(x,.65,z),.12,.12,C.white);const boat=p.at(x,.55,z,-a);boat.box(0,0,0,1.5,.35,2.8,C.white);boat.box(0,.35,0,1.4,.35,2.6,C.yellow);boat.box(0,.7,-.5,1,.55,.2,C.purple);person(0,0,.7,boat,C.red);}
    p.finish();moving.push({object:platform,speed:.0002});
    fanRoof(cx,cz+2,4.1,0,Math.PI,3.6);
  }
  fanRoof(-3,34,15,0,Math.PI,4.1);
  for(const [x,z]of[[-19,21],[-10,19],[0,19],[10,20]]){
    b.cylinder(x,.3,z,.08,3,C.white);const canopy=mesh('Blue yellow pool shade',new THREE.ConeGeometry(2,1.5,4),(x+z)%2?C.blue:C.yellow,x,3.5,z);canopy.rotation.y=Math.PI/4;
  }

  // Heartlake wave swinger: striped conical roof, circular deck and suspended seats.
  const swing=group('Heartlake City swing carousel',44,41),sb=new Bricks(swing);
  sb.cylinder(0,.25,0,10,.25,C.white);sb.cylinder(0,.5,0,8.8,.15,C.yellow);
  for(let i=0;i<3;i++)sb.cylinder(0,.65+i*1.3,0,1.65,1.3,[C.pink,C.yellow,C.blue][i]);
  sb.cylinder(0,6.1,0,7,.65,C.blue);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,n=(i+1)*Math.PI/8;
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([0,11,0,Math.cos(a)*7,6.7,Math.sin(a)*7,Math.cos(n)*7,6.7,Math.sin(n)*7],3));geo.computeVertexNormals();const panel=mesh('Blue yellow swing roof',geo,i%2?C.yellow:C.blue,0,0,0,swing);panel.material.side=THREE.DoubleSide;
    const x=Math.cos(a)*7.5,z=Math.sin(a)*7.5;for(const off of [-.28,.28])sb.beam(V(Math.cos(a)*6+off,6.3,Math.sin(a)*6),V(x+off,1.6,z),.04,.04,C.white);
    const seat=sb.at(x,1.35,z,-a);seat.box(0,0,0,1,.22,.8,C.blue);seat.box(0,.22,-.35,1,.65,.15,C.blue);if(i%3===0)person(0,0,.22,seat,C.pink);
  }
  sb.cylinder(0,11,0,.12,1,C.yellow);sb.finish();moving.push({object:swing,speed:.0001});

  // Full perimeter railway, with moving red and yellow coaches.
  const railway=new THREE.CatmullRomCurve3([V(-60,0,45),V(-61,0,-33),V(-52,0,-49),V(14,0,-49),V(40,0,-48),V(60,0,-24),V(60,0,42),V(48,0,52),V(21,0,50),V(4,0,53),V(-43,0,53)],true,'catmullrom',.15);railway.arcLengthDivisions=1000;
  for(let i=0;i<420;i++){
    const u=i/420,p=railway.getPointAt(u),q=railway.getPointAt((i+1)/420),t=railway.getTangentAt(u),n=V(t.z,0,-t.x);
    const tie=b.at(p.x,.32,p.z,Math.atan2(t.x,t.z));tie.box(0,0,0,1.5,.1,.16,C.cream);
    for(const side of [-1,1]){const a=p.clone().addScaledVector(n,side*.58),c=q.clone().addScaledVector(n,side*.58);a.y=c.y=.48;b.beam(a,c,.075,.075,'#477c63');}
  }
  const trains:THREE.Group[]=[];
  for(let i=0;i<5;i++){
    const g=group(i===0?'Railway locomotive':'Railway coach',0,0),t=new Bricks(g);t.box(0,.6,0,1.7,.3,3.2,C.green);t.box(0,.9,0,1.65,1.25,2.9,C.red);
    for(const x of [-.9,.9])for(const z of [-.9,.9]){const wheel=mesh('Train wheel',new THREE.CylinderGeometry(.33,.33,.14,12),C.navy,x,.55,z,g);wheel.rotation.z=Math.PI/2;}
    if(i===0){t.box(0,2.15,-.6,1.8,.2,1.8,C.red);t.cylinder(0,1.9,1,.25,.7,C.navy);}else{for(const x of [-.84,.84])for(const z of [-.8,0,.8])t.box(x,1.2,z,.08,.72,.57,C.blue);t.box(0,2.15,0,1.9,.2,3.1,C.yellow);}t.finish();trains.push(g);
  }
  // Woodland occupies the large quiet area behind the pastel street.
  for(let row=0;row<6;row++)for(let col=0;col<12;col++){
    const x=-54+col*5.7+(row%2)*1.2,z=-42+row*4.8;
    if(x>20||Math.hypot(x+46,z+1)<13)continue;tree(x,z,.8+((col*7+row)%5)*.1,(col+row)%4===0);
  }
  for(const [x,z]of[[-55,26],[-30,4],[-24,8],[13,4],[20,-9],[55,-41],[26,38],[19,47],[-28,39],[-36,36],[56,35]])palm(x,z,.9);
  for(let i=0;i<20;i++){const x=-46+(i*13%65),z=12+(i*7%6);person(x,z,.4,b,[C.pink,C.blue,C.yellow][i%3]);}
  for(let i=0;i<16;i++){
    const x=-54+(i*11%65),z=31+(i*7%17);
    if(x> -27&&z<46)continue;tree(x,z,.9+(i%3)*.12,i%3===0);
  }
  const leaves=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.9}),foliage.length);
  foliage.forEach(({p,s,color},i)=>{leaves.setMatrixAt(i,new THREE.Matrix4().compose(p,new THREE.Quaternion(),s));leaves.setColorAt(i,color);});leaves.name='Clustered woodland canopy';leaves.castShadow=true;leaves.receiveShadow=true;world.add(leaves);
  b.finish();
  return {world,update:(time:number)=>{
    moving.forEach(({object,speed})=>object.rotation.y=time*speed);
    trains.forEach((g,i)=>{const u=((time*.000014-i*3.7/railway.getLength())%1+1)%1,p=railway.getPointAt(u),t=railway.getTangentAt(u);g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(t.x,t.z);});
    bucket.rotation.z=-.5+Math.sin(time*.0007)*.3;
  }};
}
