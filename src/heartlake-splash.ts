import { finishWork } from './loading-work';
import { markAnimated } from './scene-performance';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { HEARTLAKE_ROADS, HEARTLAKE_RAILWAY } from './layout';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
type Point=readonly [number,number];
const C={cream:'#fff4cf',white:'#fffce8',aqua:'#89dbe5',water:'#70ccdb',blue:'#078ccd',navy:'#08699e',teal:'#24afa8',green:'#63bc42',pink:'#ed62bb',purple:'#a462bd',yellow:'#f9d53d',orange:'#efab35',red:'#e14a40',lilac:'#c8c3ed',rail:'#56beb3'};

/** Reference splash village, including the lower pools and the blue theatre. All coordinates are Heartlake-local. */
export function createHeartlakeSplash() { return finishWork(prepareHeartlakeSplash()); }

export function* prepareHeartlakeSplash(){
  yield 0;
  const world=new THREE.Group();yield 0.00609756;
  world.name='Heartlake splash village';
  yield 0.01219512;
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
  function mesh(name:string,geometry:THREE.BufferGeometry,color:string,parent:THREE.Object3D=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.5,side:THREE.DoubleSide,shadowSide:THREE.BackSide}));
    const m=new THREE.Mesh(geometry,materials.get(color)!);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function surface(name:string,vertices:number[],indices:number[],color:string,parent:THREE.Object3D=world){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return mesh(name,g,color,parent);
  }
  function group(name:string,x=0,z=0){const g=new THREE.Group();g.name=name;g.position.set(x,0,z);world.add(g);return g;}
  function spline(points:readonly Point[],closed=false){return new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),closed,'catmullrom',.45);}
  function smoothOutline(points:readonly Point[]){return spline(points,true).getPoints(140).map(p=>[p.x,p.z] as Point);}
  function slab(name:string,points:readonly Point[],bottom:number,height:number,color:string,parent:THREE.Object3D=world){
    const shape=new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    const g=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=mesh(name,g,color,parent);m.position.y=bottom;return m;
  }
  function oval(name:string,x:number,z:number,rx:number,rz:number,y:number,color:string,parent:THREE.Object3D=world,height=.06){
    const m=mesh(name,new THREE.CylinderGeometry(1,1,height,80),color,parent);m.position.set(x,y,z);m.scale.set(rx,1,rz);return m;
  }
  function tube(name:string,points:THREE.Vector3[],r:number,color:string,parent:THREE.Object3D=world){
    const c=new THREE.CatmullRomCurve3(points,false,'centripetal');return mesh(name,new THREE.TubeGeometry(c,Math.max(40,points.length*6),r,12,false),color,parent);
  }
  function ribbon(name:string,c:THREE.Curve<THREE.Vector3>,width:number,y:number,color:string,parent:THREE.Object3D=world){
    const v:number[]=[],idx:number[]=[];
    for(let i=0;i<=100;i++){
      const p=c.getPoint(i/100),t=c.getTangent(i/100);
      for(const side of [-1,1])v.push(p.x+t.z*width/2*side,y,p.z-t.x*width/2*side);
      if(i<100){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}
    }
    const m=surface(name,v,idx,color,parent);m.castShadow=false;return m;
  }
  function railing(points:THREE.Vector3[],height=.85,br=b,color=C.rail){
    for(let i=1;i<points.length;i++){
      const p=points[i-1],q=points[i],length=p.distanceTo(q),n=Math.max(1,Math.ceil(length/.55));
      for(let j=0;j<n;j++){const a=p.clone().lerp(q,j/n);br.box(a.x,a.y,a.z,.065,height,.065,color);}
      br.beam(p.clone().add(V(0,height,0)),q.clone().add(V(0,height,0)),.07,.09,color);
      br.beam(p.clone().add(V(0,.16,0)),q.clone().add(V(0,.16,0)),.065,.07,C.yellow);
    }
  }
  function person(x:number,z:number,y=.38,shirt=C.pink,br=b,swimmer=false){
    br.visitor(x, y, z, shirt, 0, swimmer ? 'idle' : 'walk');
  }
  function parasol(x:number,z:number,color:string){
    b.cylinder(x,.3,z,.045,2.65,'#c7b7a1');b.cylinder(x,.25,z,.25,.06,C.cream);
    const m=mesh('Octagonal poolside parasol',new THREE.ConeGeometry(.97,.4,8),color);m.position.set(x,3.03,z);m.rotation.y=Math.PI/8;
    for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;b.beam(V(x,3.2,z),V(x+Math.cos(a)*.97,2.83,z+Math.sin(a)*.97),.022,.025,'#ded4d3');}
  }
  function palm(x:number,z:number,s=1){
    b.beam(V(x,.3,z),V(x+.18*s,3*s,z),.21*s,.22*s,'#986f45');b.beam(V(x+.18*s,3*s,z),V(x-.3*s,6.2*s,z+.1),.17*s,.2*s,'#b58b53');
    const v:number[]=[],idx:number[]=[];
    for(let j=0;j<9;j++){
      const a=j*Math.PI*2/9,k=v.length/3;
      const at=(r:number,y:number,side=0)=>[x+(-.3+Math.cos(a)*r+Math.sin(a)*side)*s,y*s,z+(.1+Math.sin(a)*r-Math.cos(a)*side)*s];
      v.push(...at(0,6.2),...at(1.2,6.65,.35),...at(2.8,5.3),...at(1.2,6.65,-.35));idx.push(k,k+1,k+2,k,k+2,k+3);
    }
    surface('Splash village palm fronds',v,idx,'#398e45');
  }
  // The apron borders the same road and railway alignments used by the adjacent district.
  yield 0.01829268;
  const apron:Point[]=[[30,-46],[40,-47],[53,-42],[57,-34],[57,-22],[57,-8],[57,9],[56,27],[37,29],[33,22],[34,13],[30,9],[30,-5],[26,-19],[23,-33]];
  yield 0.02439024;
  slab('Continuous splash village cream apron',smoothOutline(apron),.17,.145,C.cream);

  // Blue hall: chamfered back corner, tall parapet, sparse blue masonry, and a lilac flat roof.
  yield 0.0304878;
  const hall=group('Blue hall with front octagonal turret',46,21),h=new Bricks(hall);
  yield 0.03658537;
  const plan:Point[]=[[-9,-3],[-3,-8],[9,-8],[9,7],[-9,7]];
  yield 0.04268293;
  slab('Chamfered blue hall body',plan,.33,5.2,'#087bab',hall);
  yield 0.04878049;
  slab('Blue hall deep blue roof fascia',plan.map(([x,z])=>[x*1.028,z*1.028] as Point),5.53,.29,C.navy,hall);
  yield 0.05487805;
  slab('Recessed lavender hall roof',plan.map(([x,z])=>[x*.947,z*.93] as Point),5.82,.105,C.lilac,hall);
  yield 0.06097561;
  plan.forEach(([x,z],i)=>{const [nx,nz]=plan[(i+1)%plan.length];h.beam(V(x,6.03,z),V(nx,6.03,nz),.29,.33,'#0c87b5');});
  yield 0.06707317;
  for(let row=0;row<5;row++){yield 0.06707317;for(let col=0;col<10;col++){
    if((row*7+col*3)%5>1)continue;
    const x=-7.7+col*1.65+(row%2)*.45;h.box(x,.83+row*.81,7.025,1.08,.34,.045,(col+row)%2?'#158abd':'#086fa3');
  }}
  yield 0.07317073;
  for(let row=0;row<5;row++){yield 0.07317073;for(let col=0;col<8;col++)if((row+col)%3===0)h.box(9.025,.82+row*.82,-6.5+col*1.7,.045,.33,1.04,'#148bb9');}
  yield 0.07926829;
  for(let i=0;i<24;i++){yield 0.07926829;
    const x=-6.9+(i*31%140)/10,z=-5.7+(i*17%111)/10;
    if(x<-3&&z<-3.1)continue;h.box(x,5.932,z,.38,.017,.85,i%3?'#b9b9e8':'#d6d3f1');
  }
  yield 0.08536585;
  for(const x of [-1,1.7,4.4]){yield 0.08536585;
    h.box(x,5.94,-7.72,.34,.92,.63,C.navy);
    surface('Blue roof sawtooth fin',[x-.18,6.86,-8.05,x+.18,6.86,-8.05,x+.18,6.22,-7.37,x-.18,6.22,-7.37],[0,1,2,0,2,3],C.blue,hall);
  }
  yield 0.09146341;
  h.box(7.75,5.94,-6.7,2.2,1.35,2.4,C.navy);
  yield 0.09756098;
  const blueCap=mesh('Rear blue roof cap',new THREE.ConeGeometry(1.85,1.15,4),C.blue,hall);yield 0.10365854;
  blueCap.position.set(7.75,7.83,-6.7);yield 0.1097561;
  blueCap.rotation.y=Math.PI/4;
  // Green entrance annex has narrow ridged shed roofs stepping around the left wall.
  yield 0.11585366;
  h.box(-10.15,.33,.8,3.9,3.35,7.8,'#edc64b');
  yield 0.12195122;
  h.box(-12.16,1.05,1.9,.1,2.07,2.5,C.teal);yield 0.12804878;
  h.box(-12.22,1.35,1.9,.045,1.48,1.6,C.aqua);
  yield 0.13414634;
  for(let i=0;i<9;i++){yield 0.13414634;
    const z=-2.9+i*.84;surface('Green annex roof pleat',[-12.45,3.8,z,-8.35,4.46,z,-8.35,4.46,z+.78,-12.45,3.8,z+.78],[0,1,2,0,2,3],i%2?'#209c88':'#198d80',hall);
    h.beam(V(-12.45,3.84,z),V(-8.35,4.5,z),.06,.06,'#2ab097');
  }
  yield 0.1402439;
  for(let i=0;i<5;i++){yield 0.1402439;h.box(-7.8+i*.7,4.26,-3.6,.16,.16,2.35,'#15958a');}
  // Twin silver barrel canopies are independent of the main flat roof.
  function barrel(name:string,cx:number,cz:number,r:number,length:number){
    const v:number[]=[],idx:number[]=[];
    for(let i=0;i<=40;i++){
      const a=i/40*Math.PI;
      for(const side of [-1,1])v.push(cx+Math.cos(a)*r,1.65+Math.sin(a)*r,cz+side*length/2);
      if(i<40){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}
    }
    surface(name,v,idx,'#bed8df',hall);
    for(const z of [cz-length/2,cz+length/2]){
      const pts=Array.from({length:31},(_,i)=>V(cx+Math.cos(i/30*Math.PI)*r,1.65+Math.sin(i/30*Math.PI)*r,z));tube('Dark curved canopy rim',pts,.07,'#757f78',hall);
    }
    const arch:Point[]=[[cx-r,0],[cx+r,0]];
    for(let i=0;i<=32;i++){const a=i/32*Math.PI;arch.push([cx+Math.cos(a)*r,1.55+Math.sin(a)*r]);}
    const verts=arch.flatMap(([x,y])=>[x,y,cz+length/2-.06]);const faces=THREE.ShapeUtils.triangulateShape(arch.map(([x,y])=>new THREE.Vector2(x,y)),[]).flat();surface('Orange canopy end wall',verts,faces,'#d16d38',hall);
  }
  yield 0.14634146;
  barrel('Large silver barrel entrance canopy',-9.1,-7.5,2.6,5.9);yield 0.15243902;
  barrel('Small silver barrel entrance canopy',-6.5,-5.6,1.82,3.8);
  // The three-storey octagonal turret belongs at the FRONT left corner.
  yield 0.15853659;
  const tx=-9.0,tz=6.0,r=1.93;
  yield 0.16463415;
  h.cylinder(tx,.33,tz,r+.08,.24,'#e3c65b');
  yield 0.17073171;
  for(let floor=0;floor<3;floor++){yield 0.17073171;
    const y=.57+floor*2.0;
    const body=mesh('Octagonal turret storey',new THREE.CylinderGeometry(r,r,1.7,8),floor===2?C.teal:C.white,hall);body.position.set(tx,y+.85,tz);body.rotation.y=Math.PI/8;
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,face=h.at(tx+Math.cos(a)*(r*.925+.015),y+.16,tz+Math.sin(a)*(r*.925+.015),Math.PI/2-a);
      face.box(0,0,0,1.28,1.26,.075,floor===2?'#077cbd':i%3===0?'#dd4335':i%3===1?'#37a44b':C.white);
      face.box(0,.2,.05,.52,.82,.045,floor===2?'#248cc6':i%3===2?C.aqua:i%3===0?'#a93032':'#287d43');
      face.box(-.6,0,.085,.07,1.31,.08,floor===2?C.aqua:C.green);face.box(.6,0,.085,.07,1.31,.08,floor===2?C.aqua:C.green);
    }
    const ledge=mesh('Octagonal turquoise balcony slab',new THREE.CylinderGeometry(r+.24,r+.24,.2,8),C.teal,hall);ledge.position.set(tx,y+1.8,tz);ledge.rotation.y=Math.PI/8;
    const rail:THREE.Vector3[]=[];for(let i=0;i<=8;i++){const a=i*Math.PI/4+Math.PI/8;rail.push(V(tx+Math.cos(a)*(r+.3),y+1.88,tz+Math.sin(a)*(r+.3)));}railing(rail,.55,h,C.yellow);
  }
  yield 0.17682927;
  const turretRoof=mesh('Turquoise octagonal turret cap',new THREE.ConeGeometry(2.24,.85,8),C.teal,hall);yield 0.18292683;
  turretRoof.position.set(tx,7.09,tz);yield 0.18902439;
  turretRoof.rotation.y=Math.PI/8;
  yield 0.19512195;
  const finial=mesh('Blue turret roof finial',new THREE.ConeGeometry(.65,.9,12),C.blue,hall);yield 0.20121951;
  finial.position.set(tx,7.78,tz);yield 0.20731707;
  h.cylinder(tx,8.23,tz,.13,.18,C.yellow);
  yield 0.21341463;
  h.finish();

  // Low kidney pool with four nested turquoise contours and a shallow yellow entry bridge.
  yield 0.2195122;
  const kidneyPoints:Point[]=[[33,-6],[36,-7.3],[39,-5.4],[38.5,-1.9],[40.3,1.1],[40.5,4.8],[37.9,7.4],[33.8,6.8],[31.5,3.6],[31.5,-.7]];
  yield 0.22560976;
  const kidney=smoothOutline(kidneyPoints);
  yield 0.23170732;
  slab('Kidney pool pale coping',kidney,.315,.12,C.white);
  yield 0.23780488;
  for(const [scale,y,color]of[[.94,.44,'#76cbdd'],[.8,.452,'#a7e8e8'],[.63,.465,'#50b3d2'],[.46,.478,'#86cbdc']] as const){yield 0.23780488;
    slab('Kidney pool nested water contour',kidney.map(([x,z])=>[36+(x-36)*scale,z*scale] as Point),y,.008,color);
  }
  yield 0.24390244;
  const bridge=b.at(32.2,.43,5.5,-.78);yield 0.25;
  bridge.box(0,0,0,4.8,.16,1.2,C.yellow);
  yield 0.25609756;
  for(const side of [-1,1]){yield 0.25609756;for(let i=0;i<10;i++)bridge.box(-2.25+i*.5,.16,side*.55,.055,.78,.055,C.yellow);bridge.box(0,.94,side*.55,4.8,.07,.07,C.yellow);}
  // The oval water-play terrace stands above its posts, with an S-shaped lime-edged rill.
  yield 0.26219512;
  const ovalDeck=group('Raised oval interactive water terrace',48.9,-.6);yield 0.26829268;
  ovalDeck.rotation.y=-.1;
  yield 0.27439024;
  const ob=new Bricks(ovalDeck),deckY=2.65;
  yield 0.2804878;
  oval('Raised oval dark edge',0,0,5.35,8.0,deckY,'#4a858e',ovalDeck,.16);yield 0.28658537;
  oval('Raised oval pale blue surface',0,0,5.19,7.84,deckY+.09,'#a5d9e6',ovalDeck,.045);
  yield 0.29268293;
  for(const [x,z]of[[-3.6,-4.5],[3.6,-4.5],[-3.6,4.5],[3.6,4.5],[0,7]]){yield 0.29268293;ob.cylinder(x,.32,z,.09,deckY-.32,'#b4b7aa');}
  yield 0.29878049;
  ob.box(0,.35,4.2,2,1.65,1.25,C.aqua);yield 0.30487805;
  ob.box(0,.55,4.88,.72,1.2,.06,C.yellow);yield 0.31097561;
  ob.box(0,1.44,4.95,.48,.31,.035,'#dcdfce');
  yield 0.31707317;
  const rill=spline([[.3,-5.1],[1.4,-3.2],[.1,-.8],[-1.1,1.1],[-.5,3.9],[.4,5.2]]);
  yield 0.32317073;
  ribbon('Lime outline around winding water table',rill,1.5,deckY+.17,'#b4d94f',ovalDeck);yield 0.32926829;
  ribbon('White edge inside winding water table',rill,1.12,deckY+.18,C.white,ovalDeck);yield 0.33536585;
  ribbon('Winding aqua water table',rill,.86,deckY+.2,'#48c0dd',ovalDeck);
  yield 0.34146341;
  for(const [x,z,c]of[[-2.5,-3.2,C.yellow],[.2,-5.7,C.red],[-2.3,2.3,C.orange],[2.7,-.5,C.pink],[2.5,3.8,C.yellow]] as [number,number,string][]){yield 0.34146341;person(x,z,deckY+.14,c,ob);}
  yield 0.34756098;
  ob.finish();

  // Irregular shallow lagoon; inset shapes reproduce the pale flowing floor pattern.
  yield 0.35365854;
  const lagoonPoints:Point[]=[[27,-35],[30,-41],[38,-45],[46,-44],[53,-38],[56,-30],[56,-22],[54,-13],[48,-8.7],[39,-9.6],[31,-14],[27,-23]];
  yield 0.3597561;
  const lagoon=smoothOutline(lagoonPoints);
  yield 0.36585366;
  slab('Splash lagoon irregular pale rim',lagoon,.315,.12,C.white);
  yield 0.37195122;
  const waterOutline=lagoon.map(([x,z])=>[42+(x-42)*.975,-26+(z+26)*.98] as Point);
  yield 0.37804878;
  slab('Splash lagoon shallow aqua water',waterOutline,.437,.025,'#8ddce0');
  yield 0.38414634;
  slab('Pale meandering splash lagoon floor',smoothOutline([[29,-30],[34,-35],[38,-31],[45,-34],[51,-31],[52,-26],[49,-22],[51,-17],[45,-12],[40,-14],[33,-14],[29,-20],[34,-24]]),.466,.008,'#b8e8e2');
  yield 0.3902439;
  for(const [x,z,rx,rz,color]of[[34,-18,3.6,5.8,'#8dc8d8'],[43,-15,3.2,2.2,'#92c5ce'],[48,-29,4,5,'#79c4d9'],[39,-36,3,4.2,'#66bdd0'],[31,-29,2,3,'#8bcdd7']] as const){yield 0.3902439;
    const rim=oval('Pale outline in shallow lagoon',x,z,rx+.32,rz+.32,.483,'#c1eee5',world,.008);
    const patch=oval('Blue organic lagoon floor patch',x,z,rx,rz,.493,color,world,.008);
    rim.castShadow=rim.receiveShadow=patch.castShadow=patch.receiveShadow=false;
  }
  function deck(name:string,x:number,z:number,w:number,d:number,y:number,roofColor?:string){
    const g=group(name,x,z),t=new Bricks(g);
    for(const dx of [-w*.42,w*.42])for(const dz of [-d*.4,d*.4]){t.box(dx,.45,dz,.14,y-.45,.14,C.orange);t.box(dx,.42,dz,.28,.14,.28,C.cream);}
    t.box(0,y,0,w,.19,d,C.cream);t.box(0,y+.19,0,w-.12,.04,d-.12,C.white);
    if(roofColor){
      const eave=y+2.7,ridge=y+3.8,half=w*.58;
      for(const dx of [-w*.44,w*.44])for(const dz of [-d*.42,d*.42])t.box(dx,y+.23,dz,.105,2.47,.105,C.orange);
      // Cream panels below the striped valance leave the side openings clear.
      for(const dx of [-w*.48,w*.48])t.box(dx,y+.23,0,.08,1.4,d*.81,C.cream);
      for(const side of [-1,1]){
        surface('Studded pitched splash roof',[0,ridge,-d*.62,side*half,eave,-d*.62,side*half,eave,d*.62,0,ridge,d*.62],[0,1,2,0,2,3],roofColor,g);
        t.beam(V(0,ridge,-d*.62),V(side*half,eave,-d*.62),.12,.14,roofColor);
        t.beam(V(0,ridge,d*.62),V(side*half,eave,d*.62),.12,.14,roofColor);
        for(let ix=1;ix<=3;ix++)for(let iz=0;iz<5;iz++){
          const px=side*half*ix/3.6,pz=-d*.47+iz*d*.235,py=ridge-(ridge-eave)*Math.abs(px)/half;
          t.cylinder(px,py-.02,pz,.18,.11,roofColor);
        }
      }
      for(let i=0;i<9;i++){
        const xx=-half+(i+.5)*half*2/9,top=ridge-(ridge-eave)*Math.abs(xx)/half;
        t.box(xx,top-.46,d*.625,half*2/9+.015,.46,.12,i%2?C.white:roofColor);
      }
      t.beam(V(0,ridge,-d*.66),V(0,ridge,d*.66),.12,.12,roofColor);
    }
    t.finish();return g;
  }
  yield 0.39634146;
  const blue={x:34.8,z:-24,y:4.15},pink={x:51.6,z:-34,y:6.25},yellow={x:47.3,z:-17.8,y:3.65},central={x:42.4,z:-37.3,y:8.65};
  yield 0.40243902;
  deck('Blue roof splash tower',blue.x,blue.z,3.8,3.6,blue.y,C.blue);
  yield 0.40853659;
  deck('Pink roof splash tower',pink.x,pink.z,3.8,3.6,pink.y,C.pink);
  yield 0.41463415;
  deck('Yellow roof splash tower',yellow.x,yellow.z,3.8,3.6,yellow.y,C.yellow);
  yield 0.42073171;
  deck('High central tipping bucket platform',central.x,central.z,4.8,4.2,central.y);
  function stairs(name:string,from:THREE.Vector3,to:THREE.Vector3,width:number,color:string,alternate=C.cream){
    const dx=to.x-from.x,dz=to.z-from.z,length=Math.hypot(dx,dz),n=Math.max(5,Math.ceil(Math.max(length/.43,Math.abs(to.y-from.y)/.28))),yaw=Math.atan2(dx,dz);
    const g=group(name),t=new Bricks(g);
    for(let i=0;i<n;i++){
      const u=(i+.5)/n,p=from.clone().lerp(to,u),step=t.at(p.x,p.y-.1,p.z,yaw);
      step.box(0,0,0,width,.15,length/n+.04,i%2?color:alternate);
    }
    for(const side of [-1,1]){
      const p=from.clone().add(V(dz/length*width*.48*side,0,-dx/length*width*.48*side)),q=to.clone().add(V(dz/length*width*.48*side,0,-dx/length*width*.48*side));
      railing([p,q],.8,t);
      t.beam(p.clone().add(V(0,-.18,0)),q.clone().add(V(0,-.18,0)),.11,.13,C.orange);
    }
    t.finish();
  }
  yield 0.42682927;
  stairs('Left shallow stair to blue tower',V(28.5,.55,-22.5),V(32.9,blue.y+.21,-24),2,C.aqua);
  yield 0.43292683;
  stairs('Blue to central platform ascending steps',V(blue.x,blue.y+.22,-25.8),V(40.1,central.y+.22,-36.7),1.65,C.yellow);
  yield 0.43902439;
  stairs('High bridge to pink tower',V(44.8,central.y+.22,-37.2),V(49.7,pink.y+.22,-34),1.75,C.aqua);
  yield 0.44512195;
  stairs('Pink tower magenta connecting stair',V(51.6,pink.y+.22,-32.2),V(51.0,3.88,-22.1),1.85,C.pink);
  yield 0.45121951;
  stairs('Yellow front landing stair',V(45.7,yellow.y+.22,-16.1),V(41.2,.57,-11.1),1.9,C.yellow);
  // Zigzag connecting deck has full cream flooring and open railings, not separate floating beams.
  yield 0.45731707;
  const bridgePoints=[V(36.7,4.36,-23),V(39.1,4.22,-21.4),V(42.1,4.09,-21.4),V(45.4,3.86,-18.2)];
  yield 0.46341463;
  for(const p of bridgePoints.slice(1,-1)){yield 0.46341463;
    const landing=Array.from({length:8},(_,i)=>[p.x+Math.cos(i*Math.PI/4)*1.16,p.z+Math.sin(i*Math.PI/4)*1.16] as Point);
    slab('Octagonal bridge corner landing',landing,p.y-.08,.18,C.cream);
  }
  yield 0.4695122;
  for(let i=1;i<bridgePoints.length;i++){yield 0.4695122;
    const p=bridgePoints[i-1],q=bridgePoints[i],t=q.clone().sub(p).normalize(),n=V(t.z,0,-t.x).normalize();
    const g=group('Cream zigzag splash bridge'),bb=new Bricks(g);
    // Deck edges follow the slope of both connected platforms.
    const p0=p.clone().addScaledVector(n,-1.1),p1=p.clone().addScaledVector(n,1.1),q0=q.clone().addScaledVector(n,-1.1),q1=q.clone().addScaledVector(n,1.1);
    surface('Zigzag walkway top',[p0,p1,q0,q1].flatMap(v=>[v.x,v.y+.1,v.z]),[0,2,1,1,2,3],C.cream,g);
    for(const side of [-1,1])railing([p.clone().addScaledVector(n,side*1.1).add(V(0,.1,0)),q.clone().addScaledVector(n,side*1.1).add(V(0,.1,0))],.8,bb);
    bb.box(q.x,.5,q.z,.15,q.y-.5,.15,C.orange);bb.finish();
  }
  yield 0.47560976;
  const lowerLink=[V(51,3.89,-22.1),V(50.5,3.89,-20),V(49.2,3.89,-18)];
  yield 0.48170732;
  for(let i=1;i<lowerLink.length;i++){yield 0.48170732;
    const p=lowerLink[i-1],q=lowerLink[i],n=V(q.z-p.z,0,p.x-q.x).normalize();
    const a=p.clone().addScaledVector(n,-.8),c=p.clone().addScaledVector(n,.8),d=q.clone().addScaledVector(n,-.8),e=q.clone().addScaledVector(n,.8);
    surface('Pink to yellow connecting landing',[a,c,d,e].flatMap(v=>[v.x,v.y,v.z]),[0,2,1,1,2,3],C.cream);
    for(const side of [-1,1])railing([p.clone().addScaledVector(n,side*.8),q.clone().addScaledVector(n,side*.8)],.8);
  }
  yield 0.48780488;
  for(const [x,z,y]of[[central.x,central.z,central.y],[pink.x,pink.z,pink.y]]){yield 0.48780488;railing([V(x-1.8,y+.23,z-1.7),V(x+1.8,y+.23,z-1.7)],.8);}
  yield 0.49390244;
  railing([V(40,central.y+.23,-35.2),V(44.8,central.y+.23,-35.2)],.85);
  // Open U-shaped blue chutes. Both the inner water surface and the raised sides are visible.
  function openChute(x:number){
    const c=new THREE.CatmullRomCurve3([V(x,4.5,-22.25),V(x,3.9,-20.8),V(x+.22,1.5,-16.3),V(x+.5,.91,-13.4),V(x+.5,.89,-12.6)]);
    const v:number[]=[],idx:number[]=[],r=.59,steps=70,sides=14;
    for(let i=0;i<=steps;i++){
      const p=c.getPoint(i/steps),t=c.getTangent(i/steps),n=V(t.z,0,-t.x).normalize();
      for(let j=0;j<=sides;j++){const a=j/sides*Math.PI;v.push(p.x+n.x*r*Math.cos(a),p.y-r*Math.sin(a),p.z+n.z*r*Math.cos(a));if(i<steps&&j<sides){const k=i*(sides+1)+j;idx.push(k,k+1,k+sides+1,k+1,k+sides+2,k+sides+1);}}
    }
    surface('Open blue racing chute',v,idx,C.blue);
    for(const side of [-1,1])tube('Blue chute rolled rim',c.getPoints(70).map(p=>p.clone().add(V(side*r,0,0))),.07,C.navy);
    tube('Water running down open chute',c.getPoints(70).map(p=>p.clone().add(V(0,-r+.055,0))),.075,'#63d4eb');
  }
  yield 0.5;
  openChute(34.1);yield 0.50609756;
  openChute(35.4);
  // Two-turn elevated teal helix behind the blue tower.
  yield 0.51219512;
  const helix=[V(40.1,8.95,-37.4),V(37.3,8.85,-37.4)];
  yield 0.51829268;
  for(let i=0;i<=80;i++){yield 0.51829268;const a=i/80*Math.PI*3.5;helix.push(V(32.5+Math.cos(a)*4.25,8.7-i/80*5.5,-37.4+Math.sin(a)*4.25));}
  yield 0.52439024;
  helix.push(V(28,2.6,-37),V(27,1.8,-32),V(29,1.1,-29),V(27.6,.91,-26.5));
  yield 0.5304878;
  tube('Tall teal double spiral enclosed slide',helix,.54,C.teal);
  yield 0.53658537;
  const pinkSlide=[V(53.6,6.58,-34.5),V(56.5,6.25,-33),V(56.6,5.75,-27),V(54.1,5.15,-23.8),V(54.5,4.4,-20),V(57,3.8,-19),V(56.6,3.1,-15.6),V(53.2,2.45,-15.7),V(51.8,1.8,-19),V(50.7,.93,-22.7),V(46.1,.85,-23.2)];
  yield 0.54268293;
  tube('Pink tower looping dark blue slide',pinkSlide,.43,'#147fbc');
  yield 0.54878049;
  const lowTeal=[V(49.2,3.99,-18),V(52.4,3.8,-18),V(54.7,3.3,-15.9),V(52.4,2.8,-13.9),V(50.9,2.4,-16.3),V(53.3,2.05,-17),V(54.6,1.6,-13),V(51.1,.89,-10.5),V(49.5,.83,-9.9)];
  yield 0.55487805;
  tube('Yellow tower teal curled slide',lowTeal,.51,C.teal);
  yield 0.56097561;
  for(const [points,r]of[[helix,.54],[pinkSlide,.43],[lowTeal,.51]] as [THREE.Vector3[],number][]){yield 0.56097561;
    const p=points[points.length-1],t=p.clone().sub(points[points.length-2]).normalize();
    const lip=mesh('Round waterslide outlet rim',new THREE.TorusGeometry(r,.065,8,24),points===pinkSlide?C.navy:C.teal);lip.position.copy(p);lip.quaternion.setFromUnitVectors(V(0,0,1),t);
    const opening=mesh('Dark open waterslide outlet',new THREE.CircleGeometry(r*.85,24),'#146d84');opening.position.copy(p.clone().addScaledVector(t,-.03));opening.quaternion.copy(lip.quaternion);
  }
  yield 0.56707317;
  for(const [x,z,y]of[[29,-37,5.8],[35,-40,7.1],[56.5,-28,5.3],[55.5,-17.5,3.2],[53,-14,2.1]]){yield 0.56707317;b.box(x,.48,z,.12,y-.48,.12,C.orange);}
  // Central tipping barrel is held by a yellow fork, with a visible open mouth and water sheet.
  yield 0.57317073;
  for(const x of [40.4,44.4]){yield 0.57317073;b.box(x,central.y+.2,-37.2,.18,5,.18,C.yellow);b.beam(V(x,13.8,-37.2),V(42.4,14.1,-37.2),.18,.18,C.orange);}
  yield 0.57926829;
  for(let i=0;i<4;i++){yield 0.57926829;
    const paddle=mesh('Golden tipping tower paddle',new THREE.CylinderGeometry(.47,.47,.12,10),C.yellow);paddle.rotation.x=Math.PI/2;paddle.position.set(44.45,10+i*.92,-37.0);
    b.cylinder(44.45,9.8+i*.92,-37.03,.16,.35,C.orange);
  }
  yield 0.58536585;
  const bucket=group('Animated central tipping bucket',42.4,-37.2);yield 0.59146341;
  bucket.position.y=14.15;
  yield 0.59756098;
  const shell=mesh('Open blue bucket shell',new THREE.CylinderGeometry(1.12,.82,2.0,32,1,true),C.blue,bucket);
  yield 0.60365854;
  const inner=mesh('Pale bucket interior',new THREE.CylinderGeometry(1.02,.74,1.89,32,1,true),C.aqua,bucket);yield 0.6097561;
  inner.position.y=.04;
  yield 0.61585366;
  const rim=mesh('White bucket rim',new THREE.TorusGeometry(1.11,.09,10,32),C.white,bucket);yield 0.62195122;
  rim.rotation.x=Math.PI/2;yield 0.62804878;
  rim.position.y=1.02;
  yield 0.63414634;
  const base=mesh('Blue bucket bottom',new THREE.CylinderGeometry(.82,.82,.13,32),C.blue,bucket);yield 0.6402439;
  base.position.y=-1;
  yield 0.64634146;
  const waterMaterial=new THREE.MeshPhysicalMaterial({color:'#a4e8f5',roughness:.15,transparent:true,opacity:.66,side:THREE.DoubleSide,depthWrite:false});
  yield 0.65243902;
  const waterfall=new THREE.Group();yield 0.65853659;
  waterfall.name='Tipping bucket cascading water';yield 0.66463415;
  world.add(waterfall);
  yield 0.67073171;
  const sheetV:number[]=[],sheetI:number[]=[];
  yield 0.67682927;
  for(let i=0;i<=36;i++){yield 0.67682927;
    const t=i/36,width=1.15+t*4.15,y=14.73-7.0*t,z=-36.4+t*7.1,x=42.4-t*1.6;
    for(let j=0;j<=12;j++){const u=j/12-.5;sheetV.push(x+u*width,y+.13*Math.sin(j*1.4+t*11),z+Math.sin(j*.8+t*12)*.065);if(i<36&&j<12){const k=i*13+j;sheetI.push(k,k+13,k+1,k+1,k+13,k+14);}}
  }
  yield 0.68292683;
  const sheetGeometry=new THREE.BufferGeometry();yield 0.68902439;
  sheetGeometry.setAttribute('position',new THREE.Float32BufferAttribute(sheetV,3));yield 0.69512195;
  sheetGeometry.setIndex(sheetI);yield 0.70121951;
  sheetGeometry.computeVertexNormals();
  yield 0.70731707;
  const sheet=new THREE.Mesh(sheetGeometry,waterMaterial);yield 0.71341463;
  sheet.name='Continuous falling water sheet';yield 0.7195122;
  waterfall.add(sheet);
  yield 0.72560976;
  const droplets=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:'#e2faff',roughness:.23,transparent:true,opacity:.82,depthWrite:false}),42);
  yield 0.73170732;
  droplets.name='Moving white waterfall droplets';yield 0.73780488;
  waterfall.add(droplets);
  yield 0.74390244;
  const dropletTransform=new THREE.Object3D();
  yield 0.75;
  for(let i=0;i<15;i++){yield 0.75;
    const off=(i/14-.5)*4.8,points=[V(42.4+off*.21,14.65,-36.3),V(42+off*.6,12.5,-34.1),V(40.8+off,7.6+(i%3)*.25,-29.2)];
    const foam=tube('White tipping water streak',points,.025+(i%3)*.009,'#dffaff',waterfall);foam.castShadow=false;
  }
  // Stylized fountain jets follow the splash silhouette without covering the road or railway.
  yield 0.75609756;
  const sprayMaterial=new THREE.MeshPhysicalMaterial({color:'#71d8ed',roughness:.22,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false});
  yield 0.76219512;
  for(const [x,z,dx,dz,height]of[[29,-33,-2,-2,5],[31,-39,-1,-3,8],[38,-43,-1,-1,9],[46,-42,1,-1,12],[53,-36,1,0,9],[54,-29,2,0,6],[54,-21,2,1,5]] as const){yield 0.76219512;
    const c=new THREE.QuadraticBezierCurve3(V(x,.5,z),V(x+dx*1.2,height,z+dz*1.2),V(x+dx,height*.73,z+dz));
    const m=new THREE.Mesh(new THREE.TubeGeometry(c,30,.13,8,false),sprayMaterial);m.name='Arcing blue splash jet';world.add(m);
    const drop=new THREE.Mesh(new THREE.SphereGeometry(.66,16,12),sprayMaterial);drop.name='Elongated fountain water drop';drop.position.copy(c.getPoint(1));drop.scale.set(.9,2.5,.8);drop.rotation.z=-dx*.15;world.add(drop);
  }
  // Small white jets rise along the left edge of the raised oval terrace.
  yield 0.76829268;
  for(let i=0;i<7;i++){yield 0.76829268;
    const z=-4.8+i*1.3,x=44.0-Math.sin(i/6*Math.PI)*.45;
    const c=new THREE.QuadraticBezierCurve3(V(x,.4,z),V(x-.2,4.0,z+.2),V(x+1.2,2.8,z+.5));
    const m=new THREE.Mesh(new THREE.TubeGeometry(c,20,.038,5,false),waterMaterial);m.name='Oval terrace white water jet';world.add(m);
  }
  yield 0.77439024;
  for(const [x,z,y,shirt]of[[30,-19,.5,C.orange],[32,-20,.5,C.pink],[38,-17,.5,C.yellow],[42,-21,.5,C.red],[42,-12,.5,C.orange],[46,-12,.5,C.blue],[39,-31,.5,C.yellow],[51.5,-30.7,6.1,C.green],[42.2,-35.8,8.9,C.pink],[45.5,-17,3.9,C.red]] as [number,number,number,string][]){yield 0.77439024;person(x,z,y,shirt);}

  // The wave swinger uses a bowed, slightly spiralling blue/yellow canopy above a fixed striped deck.
  yield 0.7804878;
  const swingBase=group('Wave swinger fixed red white deck',44,44),sb=new Bricks(swingBase);
  yield 0.78658537;
  sb.cylinder(0,.23,0,10.1,.18,C.cream);
  yield 0.79268293;
  for(let i=0;i<28;i++){yield 0.79268293;
    const a=i/28*Math.PI*2,aa=(i+1)/28*Math.PI*2;
    surface('Wave swinger radial floor stripe',[0,.425,0,Math.cos(a)*9.85,.425,Math.sin(a)*9.85,Math.cos(aa)*9.85,.425,Math.sin(aa)*9.85],[0,2,1],i%2?C.white:'#e46a49',swingBase);
  }
  yield 0.79878049;
  for(let i=0;i<5;i++){yield 0.79878049;sb.cylinder(0,.43+i*1.06,0,1.13,1.06,[C.pink,C.yellow,C.blue,C.pink,C.yellow][i]);}
  yield 0.80487805;
  sb.cylinder(0,5.73,0,1.6,.6,C.blue);yield 0.81097561;
  sb.finish();
  yield 0.81707317;
  const rotor=group('Rotating wave swinger canopy and seats',44,44),rb=new Bricks(rotor);
  function roofY(r:number){return 6.65+3.75*Math.pow(1-r/7.8,1.9);}
  yield 0.82317073;
  for(let i=0;i<20;i++){yield 0.82317073;
    const v:number[]=[],idx:number[]=[];
    for(let j=0;j<=28;j++){
      const r=j/28*7.8;
      for(const k of [i,i+1]){const a=k/20*Math.PI*2+.25*j/28;v.push(Math.cos(a)*r,roofY(r),Math.sin(a)*r);}
      if(j<28){const k=j*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}
    }
    surface('Curved blue yellow wave swinger canopy',v,idx,i%2?C.yellow:C.blue,rotor);
  }
  yield 0.82926829;
  rb.cylinder(0,6.03,0,7.82,.57,C.navy);
  yield 0.83536585;
  const swingerRim=mesh('Thin golden canopy edge',new THREE.TorusGeometry(7.82,.055,8,100),C.yellow,rotor);yield 0.84146341;
  swingerRim.rotation.x=-Math.PI/2;yield 0.84756098;
  swingerRim.position.y=6.65;
  yield 0.85365854;
  const tip=mesh('Golden wave swinger crown',new THREE.SphereGeometry(.87,24,12),C.yellow,rotor);yield 0.8597561;
  tip.position.y=10.34;yield 0.86585366;
  tip.scale.y=.52;
  yield 0.87195122;
  for(let i=0;i<18;i++){yield 0.87195122;
    const a=i/18*Math.PI*2,x=Math.cos(a)*8.15,z=Math.sin(a)*8.15;
    const chair=rb.at(x,1.3,z,-a);chair.box(0,0,0,.88,.18,.82,C.blue);chair.box(0,.18,-.34,.88,.7,.13,C.blue);
    for(const side of [-1,1]){chair.box(side*.46,.18,0,.08,.45,.7,C.yellow);rb.beam(V(Math.cos(a)*7.2+Math.sin(a)*side*.35,6.05,Math.sin(a)*7.2-Math.cos(a)*side*.35),V(x+Math.sin(a)*side*.35,1.9,z-Math.cos(a)*side*.35),.035,.035,C.white);}
    if(i%3===0)person(0,0,.18,[C.pink,C.orange,C.yellow][i%3],chair);
  }
  yield 0.87804878;
  rb.finish();
  // Parasols follow the two pool contours and continue towards the theatre entrance.
  yield 0.88414634;
  for(const [x,z,c]of[[27.8,-14.5,C.purple],[29,-9,C.pink],[31,-7.9,C.pink],[33.8,-7.2,C.purple],[39,-7.2,C.aqua],[43,-7.4,C.pink],[46,-8.4,C.pink],[32.9,-4.8,C.pink],[31,-1.2,C.pink],[40.7,-1.7,C.pink],[42,3.7,C.pink],[40.6,8.1,C.purple],[53.5,9,C.aqua],[54,6.8,C.purple],[54,1.7,C.pink],[36,32.3,C.pink],[38.5,31.8,C.purple]] as [number,number,string][]){yield 0.88414634;parasol(x,z,c);}
  yield 0.8902439;
  for(const [x,z,s]of[[26.8,-18,.95],[55,-8,1],[55.3,5,.98],[30.8,6.5,.95],[34.1,10.4,.93]]){yield 0.8902439;palm(x,z,s);}
  yield 0.89634146;
  for(const [x,z,c]of[[29.7,-5,C.red],[30.6,-5,C.yellow],[31.5,-5,C.pink],[43.3,8.8,C.orange],[44.2,8.8,C.pink],[41.3,28.5,C.blue]] as [number,number,string][]){yield 0.89634146;person(x,z,.35,c);}
  // Extend the smooth lawn outside the railway, so the backdrop is woodland as in the reference.
  yield 0.90243902;
  slab('Eastern splash woodland ground',[[10,-53.65],[48,-54],[63,-39],[64,39],[78,39],[78,-70],[10,-70]],-.2,.32,'#86b853');
  yield 0.90853659;
  const spine=new THREE.CatmullRomCurve3([...[...HEARTLAKE_ROADS.north].reverse(),...HEARTLAKE_ROADS.south.slice(1)].map(([x,z])=>V(x,0,z)),false,'catmullrom',.42);
  yield 0.91463415;
  spine.arcLengthDivisions=1000;
  yield 0.92073171;
  const roadPoints=spine.getSpacedPoints(500),railway=new THREE.CatmullRomCurve3(HEARTLAKE_RAILWAY.map(([x,z])=>V(x,0,z)),true,'catmullrom',.32),railPoints=railway.getSpacedPoints(600);
  yield 0.92682927;
  const foliage:{p:THREE.Vector3;s:THREE.Vector3;c:THREE.Color}[]=[];
  yield 0.93292683;
  for(let i=0;i<58;i++){yield 0.93292683;
    const x=i<42?66+(i%4)*3.2+Math.sin(i*4)*.8:23+(i-42)*3.15;
    const z=i<42?-45+Math.floor(i/4)*7.3+Math.cos(i*2): -57-(i%3)*3.2;
    if(roadPoints.some(p=>Math.hypot(x-p.x,z-p.z)<6.3)||railPoints.some(p=>Math.hypot(x-p.x,z-p.z)<3.6))continue;
    const scale=.76+(i%5)*.09;b.cylinder(x,.12,z,.15,2.6*scale,'#a29a6a');
    for(let j=0;j<6;j++){const a=j*2.4;foliage.push({p:V(x+Math.cos(a)*.7*scale,(2.6+(j%3)*.54)*scale,z+Math.sin(a)*.7*scale),s:V(1.3*scale,1.7*scale,1.3*scale),c:new THREE.Color(j%2?'#7faf4f':'#689d47')});}
  }
  yield 0.93902439;
  for(const [x,z]of[[42,32],[45,32],[48,32],[51,32],[31.5,-8],[56,12]]){yield 0.93902439;
    b.cylinder(x,.3,z,.12,1.4,'#a39466');for(let i=0;i<4;i++)foliage.push({p:V(x+Math.cos(i*2.4)*.55,1.7+i*.27,z+Math.sin(i*2.4)*.55),s:V(.9,1.1,.9),c:new THREE.Color(i%2?'#8ebe58':'#6ba445')});
  }
  yield 0.94512195;
  const leaves=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshStandardMaterial({roughness:.95}),foliage.length);
  yield 0.95121951;
  foliage.forEach(({p,s,c},i)=>{leaves.setMatrixAt(i,new THREE.Matrix4().compose(p,new THREE.Quaternion(),s));leaves.setColorAt(i,c);});yield 0.95731707;
  leaves.name='Woodland outside splash railway';yield 0.96341463;
  leaves.castShadow=true;yield 0.9695122;
  leaves.receiveShadow=true;yield 0.97560976;
  world.add(leaves);
  yield 0.98170732;
  b.finish();
  yield 0.98780488;
  markAnimated(bucket, rotor, droplets);
  yield 0.99390244;
  return {world,obstructsLandscape:(x:number,z:number,padding=0)=>x>23-padding&&x<59+padding&&z>-47-padding&&z<30+padding,update:(time:number)=>{
    bucket.rotation.x=.87+Math.sin(time*.00065)*.18;
    waterMaterial.opacity=.55+(Math.sin(time*.00065)+1)*.08;
    rotor.rotation.y=time*.000095;
    for(let i=0;i<42;i++){
      const t=(i/42+time*.00029)%1,side=((i*17%41)/41-.5)*5.1;
      dropletTransform.position.set(42.4-t*1.6+side*(.2+t*.8),14.7-7.65*t,-36.4+7.3*t);
      dropletTransform.scale.set(.045+(i%3)*.018,.15+(i%4)*.038,.045);
      dropletTransform.updateMatrix();droplets.setMatrixAt(i,dropletTransform.matrix);
    }
    droplets.instanceMatrix.needsUpdate=true;
  }};
}
