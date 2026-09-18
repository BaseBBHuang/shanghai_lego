import * as THREE from 'three';
import polygonClipping, { type Pair, type Polygon } from 'polygon-clipping';
import { Bricks } from './bricks';
import { createDetailedTrainingCourt, createDetailedWaterPavilion } from './ninjago-details';
import { CITY_LAYOUT, NINJAGO_LAYOUT, ninjagoPoint } from './layout';
import { createCreativeRiverCurve, creativeToMonkie } from './river-layout';
import { polygonShapes, riverPolygonsInMonkie } from './river-surface';

type Point=readonly [number,number];
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const C={cream:'#f6eed4',ivory:'#e8debc',red:'#b9242d',scarlet:'#d63037',black:'#323638',gold:'#d8b957',green:'#418554',lime:'#88bb56',water:'#32b5df',blue:'#278cba',pink:'#e6a0ca',white:'#fbf3df',brown:'#795b43'};
export const NINJAGO = {
  center:ninjagoPoint(58,3,55),temple:ninjagoPoint(74,4,1),water:ninjagoPoint(68,3,46),
  jay:ninjagoPoint(4,3,85),play:ninjagoPoint(48,3,100),kai:ninjagoPoint(115,3,69),dragon:ninjagoPoint(133,5,153),
} as const;
export const NINJAGO_GATEWAYS={
  north:{position:[-14,62] as Point,width:11,yaw:Math.PI/2},
  south:{position:[107,117] as Point,width:11,yaw:Math.atan2(4,10)},
};
const gatePosts=({position:[x,z],width,yaw}:typeof NINJAGO_GATEWAYS.north):[Point,Point]=>[-1,1].map(side=>[x+Math.cos(yaw)*side*width/2,z-Math.sin(yaw)*side*width/2] as Point) as [Point,Point];
const [northOuter,northInner]=gatePosts(NINJAGO_GATEWAYS.north);
const [southWest,southEast]=gatePosts(NINJAGO_GATEWAYS.south);
export const NINJAGO_PATHS={
  north:[[0,-48],[-5,-30],[-6,-10],[-9,15],[-15,35],[-22,53],[-22,62],[-14,62],[-6,62],[12,61],[28,62]] as readonly Point[],
  south:[[95,94],[103,107],[107,117],[111,127],[103,129],[94,133],[80,155],[78,195]] as readonly Point[],
  dragon:[[111,127],[111,130],[110,134]] as readonly Point[],
  bridge:[[-54,15],[-31.5,15],[-9,15]] as readonly Point[],
  west:[[-9,15],[-15,35],[-22,53]] as readonly Point[],
  creative:[[-82,-52],[-74,-30],[-62,-7],[-54,15]] as readonly Point[],
  promenade:[[28,62],[38,68],[49,74],[63,78],[79,86],[95,94]] as readonly Point[],
  pavilion:[[28,62],[37,47],[43,30],[58,22],[84,22],[101,31],[100,45],[92,58],[92,76],[95,94]] as readonly Point[],
};

/** Reference-map district: the western river remains part of the park's shared water mesh. */
export function createNinjago(){
  const world=new THREE.Group();world.name='LEGO Ninjago reference district';
  world.position.set(...ninjagoPoint(0,.55,0));world.rotation.y=CITY_LAYOUT.yaw;world.scale.set(CITY_LAYOUT.scale,1,CITY_LAYOUT.scale);
  const bricks=new Bricks(world),updates:((t:number)=>void)[]=[],materials=new Map<string,THREE.MeshStandardMaterial>();
  const river=riverPolygonsInMonkie(1.3).map(p=>p.map(r=>r.map(([x,z])=>[x-NINJAGO_LAYOUT.x,z-NINJAGO_LAYOUT.z] as Pair)));
  const riverPoints=createCreativeRiverCurve().getSpacedPoints(2200).map(creativeToMonkie).map(p=>p.sub(V(NINJAGO_LAYOUT.x,0,NINJAGO_LAYOUT.z)));
  function mesh(name:string,g:THREE.BufferGeometry,color:string,parent:THREE.Object3D=world){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.54,side:THREE.DoubleSide}));
    const m=new THREE.Mesh(g,materials.get(color)!);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function group(name:string,x:number,z:number,y=0){const g=new THREE.Group();g.name=name;g.position.set(x,y,z);world.add(g);return g;}
  function slab(name:string,outline:readonly Point[],y:number,h:number,color:string,clip=false,parent:THREE.Object3D=world){
    const polygon:Polygon=[outline.map(([x,z])=>[x,z] as Pair)];
    const shapes=polygonShapes(clip?polygonClipping.difference(polygon,river):[polygon]);
    const g=new THREE.ExtrudeGeometry(shapes,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);
    const m=mesh(name,g,color,parent);m.position.y=y;return m;
  }
  function disk(name:string,x:number,z:number,r:number,y:number,h:number,color:string,parent:THREE.Object3D=world,segments=64){
    const m=mesh(name,new THREE.CylinderGeometry(r,r,h,segments),color,parent);m.position.set(x,y+h/2,z);return m;
  }
  function curve(points:readonly Point[]){const c=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),false,'catmullrom',.3);c.arcLengthDivisions=800;return c;}
  const paths:{curve:THREE.CatmullRomCurve3;width:number}[]=[];
  function path(name:string,points:readonly Point[],width:number,endHeight=.32){
    const c=curve(points),outline:Point[]=[];
    for(const side of [-1,1])for(let i=0;i<=160;i++){const u=side<0?i/160:1-i/160,p=c.getPointAt(u),t=c.getTangentAt(u);outline.push([p.x+t.z*side*width/2,p.z-t.x*side*width/2]);}
    const m=slab(name,outline,.19,.13,C.cream,true);
    if(endHeight===.32){
      // The courtyard supplies the interior paving, without coplanar road overlays.
      const shapes=polygonShapes(polygonClipping.difference([outline.map(([x,z])=>[x,z] as Pair)],river,[court.map(([x,z])=>[x,z] as Pair)]));
      m.geometry.dispose();m.geometry=new THREE.ExtrudeGeometry(shapes,{depth:.13,bevelEnabled:false});m.geometry.rotateX(-Math.PI/2);
    }
    if(endHeight>.32){
      // Cross-sections keep both edges level and avoid long, diagonal ramp triangles.
      const vertices:number[]=[];
      const section=(u:number)=>{
        const p=c.getPointAt(u),t=c.getTangentAt(u),y=.13+(endHeight-.32)*THREE.MathUtils.smoothstep(u,0,.65);
        return [-1,1].map(side=>V(p.x+t.z*side*width/2,y,p.z-t.x*side*width/2));
      };
      const face=(a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3,d:THREE.Vector3)=>vertices.push(...a.toArray(),...b.toArray(),...c.toArray(),...a.toArray(),...c.toArray(),...d.toArray());
      for(let i=0;i<160;i++){
        const [a,b]=section(i/160),[c,d]=section((i+1)/160),low=(p:THREE.Vector3)=>p.clone().add(V(0,-.13,0));
        face(a,b,d,c);face(low(c),low(d),low(b),low(a));face(a,c,low(c),low(a));face(d,b,low(b),low(d));
        if(i===0)face(b,a,low(a),low(b));if(i===159)face(c,d,low(d),low(c));
      }
      m.geometry.dispose();m.geometry=new THREE.BufferGeometry();m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));m.geometry.computeVertexNormals();
    }
    paths.push({curve:c,width});return c;
  }
  function sign(parent:THREE.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,bg=C.black){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192;const ctx=canvas.getContext('2d')!;
    ctx.fillStyle=bg;ctx.fillRect(0,0,1024,192);ctx.strokeStyle=C.gold;ctx.lineWidth=9;ctx.strokeRect(8,8,1008,176);ctx.fillStyle=C.white;ctx.font='900 105px "PingFang SC",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,100,970);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));m.name=`Ninjago sign ${text}`;m.position.set(x,y,z);parent.add(m);
  }
  function person(b:Bricks,x:number,y:number,z:number,color:string,yaw=0){
    const p=b.at(x,y,z,yaw,.4);for(const dx of [-.3,.3])p.box(dx,0,0,.47,.9,.57,C.black);
    p.box(0,.9,0,1.16,1.1,.66,color);p.cylinder(0,2,0,.42,.65,'#f2ce39');p.cylinder(0,2.65,0,.23,.13,'#f2ce39');
    for(const dx of [-.71,.71])p.box(dx,.95,0,.25,.9,.4,color);
  }
  function fence(points:readonly Point[],height=1.5){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[nx,nz]=points[i],length=Math.hypot(nx-x,nz-z),count=Math.ceil(length/3.5);
      for(let j=0;j<count;j++){
        const u=j/count,v=(j+1)/count,a=V(x+(nx-x)*u,.34,z+(nz-z)*u),q=V(x+(nx-x)*v,.34,z+(nz-z)*v);
        const panel=bricks.at((a.x+q.x)/2,.34,(a.z+q.z)/2,Math.atan2(-(q.z-a.z),q.x-a.x));
        panel.box(0,.12,0,length/count-.12,height-.2,.26,C.white);
        panel.box(0,0,0,length/count,.14,.4,C.ivory);
        bricks.box(a.x,a.y,a.z,.34,height+.17,.34,C.red);
        bricks.beam(a.clone().add(V(0,height,0)),q.clone().add(V(0,height,0)),.2,.37,C.red);
      }
    }
  }
  function gate(name:string,x:number,z:number,width=9,yaw=0){
    const root=group(name,x,z);root.rotation.y=yaw;const b=new Bricks(root);
    for(const side of [-1,1]){
      b.cylinder(side*width/2,.32,0,.68,.35,C.ivory);b.cylinder(side*width/2,.67,0,.43,6.6,C.red);
      b.cylinder(side*width/2,7.27,0,.63,.35,C.red);b.cylinder(side*width/2,7.62,0,.51,.21,C.scarlet);
    }
    b.box(0,5.4,0,width+1.2,.34,.6,C.red);b.box(0,6.78,0,width+1.6,.4,.68,C.red);
    b.box(0,7.18,0,1.7,.2,.75,C.gold);b.box(0,7.38,0,1.4,.7,.58,C.black);
    const canvas=document.createElement('canvas');canvas.width=1400;canvas.height=170;const ctx=canvas.getContext('2d')!;
    ctx.fillStyle=C.white;ctx.fillRect(0,0,1400,170);ctx.fillStyle=C.red;ctx.fillRect(18,20,158,130);
    ctx.fillStyle=C.white;ctx.font='900 46px sans-serif';ctx.fillText('LEGO',26,104);
    ctx.fillStyle=C.black;ctx.font='900 73px "PingFang SC",sans-serif';ctx.textBaseline='middle';ctx.fillText('NINJAGO · 幻影忍者园区',196,91,1175);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    for(const side of [-1,1]){
      const board=new THREE.Mesh(new THREE.PlaneGeometry(width-.8,1.02),new THREE.MeshBasicMaterial({map:texture}));
      board.name='Ninjago entrance name board';board.position.set(0,6.22,side*.36);board.rotation.y=side<0?Math.PI:0;root.add(board);
    }
    b.finish();
  }
  function wall(b:Bricks,w:number,d:number,y:number,h:number){
    b.box(0,y,0,w,h,d,C.cream);
    for(const side of [-1,1]){
      for(let row=0;row<Math.floor(h/.62);row++)for(let x=-w/2+.9;x<w/2-.4;x+=1.8){
        const px=x+(row%2)*.42;if(px>w/2-.4)continue;b.box(px,y+row*.62,side*(d/2+.025),1.72,.57,.13,row%5===0?C.ivory:C.cream);
      }
      for(let x=-w/2+.4;x<=w/2;x+=3.5){b.box(x,y,side*(d/2+.12),.22,h,.2,C.red);b.box(x,y+h,side*(d/2+.12),.3,.35,.35,C.red);}
      b.box(0,y+h-.4,side*(d/2+.13),w,.32,.25,C.red);
    }
    for(const side of [-1,1])b.box(side*(w/2+.03),y,0,.23,h,d,C.red);
  }
  function roof(b:Bricks,w:number,d:number,y:number,color:string,rise:number){
    const rows=Math.ceil(d/2/.75),columns=Math.ceil(w/1.9),dx=w/columns,dz=d/2/rows,tileHeight=rise/rows+.22;
    for(const side of [-1,1])for(let row=0;row<rows;row++){
      const z=side*(row+.5)*dz,ry=y+rise*(1-(row+.5)/rows);
      for(let col=0;col<columns;col++){
        const x=-w/2+(col+.5)*dx;b.box(x,ry,z,dx-.035,tileHeight,dz+.1,color);
        if(row%3===1&&col%2===0)b.at(x,ry+tileHeight,z,0,.36).stud(0,0,0,color);
      }
    }
    for(let level=0;level<Math.ceil(rise/.55);level++)for(const side of [-1,1]){
      const h=Math.min(.55,rise-level*.55),depth=Math.max(.1,d*(1-(level*.55+h)/rise));b.box(side*(w/2-1.2),y+level*.55,0,.3,h,depth,C.cream);
    }
    b.box(0,y+rise,0,w+.6,.3,.5,color);
    for(const side of [-1,1]){b.box(0,y,side*d/2,w+1,.27,.45,color);b.box(side*w/2,y+rise+.12,0,.6,.35,.65,C.gold);}
  }
  function house(name:string,x:number,z:number,w:number,d:number,h:number,color:string,rise=3){
    const root=group(name,x,z),b=new Bricks(root);b.box(0,.32,0,w+1,.3,d+1,C.ivory);wall(b,w,d,.62,h);roof(b,w+2.4,d+2.3,h+.7,color,rise);
    for(let px=-w/2+2;px<w/2-1;px+=3.5){b.box(px,1.1,d/2+.16,2.6,h*.5,.12,C.brown);for(const xx of [-.75,0,.75])b.box(px+xx,1.15,d/2+.24,.065,h*.47,.05,C.gold);}
    return {root,b,h:h+.7};
  }
  function hipRoof(b:Bricks,w:number,d:number,y:number,color:string,rise:number,levels=10){
    // Solid overlapping brick courses form four slopes and a short ridge.
    for(let i=0;i<levels;i++){
      const inset=i/(levels-1)*(d/2-.7),width=w-2*inset,depth=d-2*inset,h=rise/levels;
      b.box(0,y+i*h,0,width,h+.025,depth,color);
      for(let x=-width/2+.55;x<width/2;x+=1.1)for(const side of [-1,1]){
        b.box(x,y+(i+1)*h,side*(depth/2-.28),1.055,.035,.48,color);
        if(i%3===0&&Math.round(x*2)%3===0)b.at(x,y+(i+1)*h+.035,side*(depth/2-.3),0,.22).stud(0,0,0,color);
      }
    }
    b.box(0,y+rise+.02,0,w-d+1.8,.2,1.25,color);
  }
  function lowHall(name:string,x:number,z:number,w:number,d:number,h:number,roofColor:string,rise:number,gabled=false){
    const root=group(name,x,z),b=new Bricks(root);b.box(0,.32,0,w+.6,.22,d+.6,C.ivory);b.box(0,.54,0,w,h,d,C.cream);
    for(const side of [-1,1]){
      for(let px=-w/2+.4;px<w/2;px+=3.4){b.box(px,.54,side*(d/2+.04),.2,h,.16,C.red);b.box(px,h*.63,side*(d/2+.08),3.3,.16,.16,C.red);}
      b.box(0,.65,side*(d/2+.07),w,.19,.17,C.red);b.box(0,h+.4,side*(d/2+.07),w,.24,.2,C.red);
    }
    if(gabled)roof(b,w+2.2,d+2.1,h+.64,roofColor,rise);else hipRoof(b,w+2.2,d+2.1,h+.64,roofColor,rise);
    return {root,b};
  }
  function flatRoof(b:Bricks,w:number,d:number,y:number,color:string,trim:string){
    b.box(0,y,0,w,.23,d,color);
    for(const side of [-1,1]){b.box(0,y+.24,side*(d/2-.22),w,.13,.36,trim);b.box(side*(w/2-.22),y+.24,0,.36,.13,d,trim);}
    for(let x=-w/2+.8;x<w/2-.5;x+=1.8)for(let z=-d/2+.8;z<d/2-.5;z+=1.8){b.box(x,y+.235,z,1.76,.025,1.76,color);if(Math.round(x+z)%5===0)b.at(x,y+.26,z,0,.27).stud(0,0,0,color);}
  }

  slab('Ninjago landscaped brick base',[[-37,-42],[21,-44],[82,-28],[140,-8],[146,70],[126,110],[175,139],[180,192],[150,210],[93,212],[53,169],[18,130],[-21,112],[-35,72]],-.08,.09,'#83b554',true);
  const court:Point[]=[northInner,[-7,53],[-6,37],[-3,15],[0,-3],[0,-28],[37,-33],[78,-15],[120,8],[135,30],[136,66],[132,94],[118,112],southEast,southWest,[97,124],[88,128],[74,131],[27,120],[-8,109],[-21,91],[-22,70],northOuter];
  const courtyard=slab('Ninjago continuous ivory courtyard',court,.19,.13,C.cream,true);
  // Pale hexagonal paving continues from each gate across the entire pedestrian court.
  const paving=document.createElement('canvas');paving.width=512;paving.height=296;const pavingContext=paving.getContext('2d')!;
  pavingContext.fillStyle=C.cream;pavingContext.fillRect(0,0,512,296);pavingContext.strokeStyle='#fffbee';pavingContext.lineWidth=5;
  for(let col=-1;col<=3;col++)for(let row=-1;row<=2;row++){
    const x=col*256,z=row*296+(col%2)*148;pavingContext.beginPath();
    for(let edge=0;edge<=6;edge++){const a=edge*Math.PI/3,px=x+Math.cos(a)*512/3,pz=z+Math.sin(a)*512/3;edge?pavingContext.lineTo(px,pz):pavingContext.moveTo(px,pz);}
    pavingContext.stroke();
  }
  const pavingTexture=new THREE.CanvasTexture(paving);pavingTexture.colorSpace=THREE.SRGBColorSpace;pavingTexture.wrapS=pavingTexture.wrapT=THREE.RepeatWrapping;pavingTexture.anisotropy=8;
  const groundPositions=courtyard.geometry.getAttribute('position'),pavingUV:number[]=[];
  for(let i=0;i<groundPositions.count;i++)pavingUV.push(groundPositions.getX(i)/12,groundPositions.getZ(i)/(4*Math.sqrt(3)));
  courtyard.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(pavingUV,2));
  courtyard.material=new THREE.MeshStandardMaterial({map:pavingTexture,roughness:.8,side:THREE.DoubleSide});
  path('Monkie Kid to Ninjago continuous approach',NINJAGO_PATHS.north,8);
  path('Ninjago south exit promenade',NINJAGO_PATHS.south,8);
  path('Little dragon queue approach',NINJAGO_PATHS.dragon,5,2.72);
  path('West bridge to Ninjago courtyard',NINJAGO_PATHS.west,7);
  path('Creative island to Ninjago bridge',NINJAGO_PATHS.creative,6);
  path('Ninjago main garden promenade',NINJAGO_PATHS.promenade,9);
  path('Ninjago pavilion and hall walkway',NINJAGO_PATHS.pavilion,6);
  paths.push({curve:curve(NINJAGO_PATHS.bridge),width:6.3});
  disk('South promenade turning plaza',78,195,5.7,.19,.13,C.cream);
  // Continuous raised bridge: deck and rails rise together, leaving room for river boats.
  const bridge=group('Ninjago western river bridge',0,0),bb=new Bricks(bridge);
  for(let i=0;i<72;i++){
    const u=i/72,v=(i+1)/72,x=-54+45*u,nx=-54+45*v;
    const h=(t:number)=>.32+3.5*THREE.MathUtils.smoothstep(Math.min(t,1-t),0,.24);
    bb.beam(V(x,h(u)-.14,15),V(nx,h(v)-.14,15),.28,6.3,C.cream);
    for(const side of [-1,1]){bb.box(x,h(u),15+side*3,.11,1.05,.11,C.blue);bb.beam(V(x,h(u)+1.05,15+side*3),V(nx,h(v)+1.05,15+side*3),.1,.1,C.blue);}
  }
  bb.finish();
  for(const [name,{position:[x,z],width,yaw}]of Object.entries(NINJAGO_GATEWAYS))gate(`Ninjago ${name} red gateway`,x,z,width,yaw);
  fence([northOuter,[-22,70],[-21,91],[-8,109],[27,120],[74,131],[88,128],[97,124],southWest]);
  fence([southEast,[118,112],[132,94],[140,68],[140,33],[127,10]]);
  fence([northInner,[-7,53],[-6,37],[-3,15],[0,-3],[0,-28]]);
  // The bridge and woodland road join outside the north gate; planted verges frame its opening.
  slab('North gate inner cherry verge',[[-13,68],[-6,67],[6,66],[16,67],[17,72],[4,71],[-9,73],[-18,72]],.323,.06,'#91b95d');
  slab('North gate green hall verge',[[-13,56],[-5,55],[4,49],[23,49],[24,54],[6,55],[-4,59],[-13,59]],.323,.06,'#91b95d');
  slab('North entrance woodland verge',[[-27,45],[-26,28],[-21,12],[-17,-8],[-20,-25],[-26,-16],[-32,14],[-34,38]],.07,.04,'#78a853',true);

  // The skyline garden marks the opposite bank beside the same bridge in both references.
  const skyline=group('Ninjago bridge miniature skyline garden',-76,-3),mb=new Bricks(skyline);
  mb.box(0,.22,0,14,.12,12,'#a2c87b');
  for(const [x,z,w,d,h,color]of[[-4,0,1.6,1.7,12,'#d0ad6c'],[-1,-2,1.6,1.6,21,'#87c9d1'],[2,1,2,2,17,'#58b4c5'],[5,-1,1.3,1.7,19,'#87d0d7'],[0,3,1.4,1.4,13,'#438dc3']] as const){
    mb.box(x,.34,z,w,h,d,color);
    for(let j=0;j<h/.7;j++)mb.box(x,.55+j*.7,z+d/2+.02,w+.07,.055,.07,C.ivory);
    for(const dx of [-w/2,w/2])mb.box(x+dx,.34,z+d/2+.06,.09,h,.09,C.white);
    mb.cylinder(x,h+.34,z,.07,2.4,C.gold);mb.at(x,h+.34,z,0,.45).stud(0,0,0,color);
  }
  mb.finish();

  // 76–78: a rear black hall, short red links and low red wings flank a taller gatehouse.
  const back=lowHall('Ninjago long black roof hall',25,-14,44,19,5.1,C.black,2.9,true);back.b.finish();
  const link=lowHall('Ninjago low connecting hall',53,-5,18,18,4.2,C.red,2.1);link.b.finish();
  const red=lowHall('Ninjago red roof main hall',84,3,56,19,4.3,C.red,3.05);
  for(const side of [-1,1]){
    const awning=red.b.at(side*18,0,11.6);hipRoof(awning,23,5.6,4.25,C.black,.6,4);
    awning.box(0,.32,.25,21.6,3.88,3.5,C.cream);
    for(const x of [-10,-5,0,5,10])awning.box(x,.32,2.04,.27,3.95,.25,C.red);
    awning.box(0,.65,2.06,21.6,.2,.19,C.red);
    awning.box(0,3.24,2.06,21.6,.22,.19,C.red);
    for(const x of [-7.5,-2.5,2.5,7.5]){
      awning.box(x,1.05,2.08,3.8,1.8,.1,'#c7cfbd');
      awning.box(x,1.05,2.16,.12,1.8,.12,C.red);
    }
  }
  red.b.finish();
  const portal=group('Ninjago golden spire entrance',84,15),pb=new Bricks(portal);
  // Two piers leave a real passage; the red upper storey has white inset panels.
  for(const x of [-4.2,4.2]){pb.box(x,.32,0,1.5,5.6,5,C.cream);pb.box(x-.58,.32,2.55,.24,5.6,.2,C.red);pb.box(x+.58,.32,2.55,.24,5.6,.2,C.red);}
  pb.box(0,5.72,0,10,4.3,5.8,C.red);
  for(const x of [-3.5,0,3.5]){pb.box(x,6.25,3,1.85,2.9,.14,C.white);pb.box(x,6.25,3.12,.14,2.9,.12,C.red);}
  hipRoof(pb,13.8,10,10.1,C.black,2.65,9);
  for(let i=0;i<6;i++)pb.cylinder(0,12.97+i*.43,0,.76-i*.105,.42,C.gold);
  hipRoof(pb,13.2,5.5,5.48,C.black,.72,4);
  sign(portal,'NINJAGO',0,4.88,2.96,8.2,1.05);pb.finish();

  // 75: a broad flat green roof, a rear terrace and a small raised green clerestory.
  const green=group('Ninjago green roof training hall',12,33),gb=new Bricks(green);
  gb.box(0,.32,0,31,.2,22,C.ivory);gb.box(0,.52,0,30,3.5,21,C.cream);
  for(let x=-13.8;x<14;x+=2.3){gb.box(x,.65,10.58,1.9,2.75,.15,'#a7bcb0');gb.box(x-1,.6,10.7,.12,3.15,.16,C.ivory);}
  gb.box(5,.52,-12,21,3.5,8,C.cream);flatRoof(gb.at(5,0,-12),22.5,9,4.15,C.green,C.ivory);
  flatRoof(gb,33,24,4.15,C.green,C.ivory);
  gb.box(6,4.4,-6.5,13,1.65,8,C.cream);gb.box(6,5.25,-2.42,11.8,.65,.13,'#8da97c');
  flatRoof(gb.at(6,0,-6.5),14.5,9.2,6.06,'#2e774b',C.gold);
  gb.box(0,3.35,10.84,30,.68,.45,C.green);gb.finish();

  const waterCourt=createDetailedWaterPavilion();waterCourt.position.set(68,0,46);world.add(waterCourt);

  function halfCanopy(b:Bricks,r:number,start:number,end:number,postColor=C.red){
    const sections=18;
    for(let i=0;i<sections;i++){
      const a=start+(end-start)*(i+.5)/sections,w=(end-start)*r/sections+.15,p=b.at(Math.sin(a)*r,0,Math.cos(a)*r,a);
      p.box(0,.33,0,w,.19,3.7,C.ivory);p.box(0,.52,1.4,w-.04,2.55,.2,'#b8b8a7');
      if(i%2===0)p.box(-w/2,.52,1.42,.2,3.72,.24,postColor);
      p.box(0,3.88,0,w,.23,4.2,C.black);p.box(0,4.11,0,w-.025,.21,3.45,C.black);p.box(0,4.32,-.15,w-.04,.2,2.1,C.black);
      p.box(0,4.33,1.2,w,.065,.1,C.gold);
    }
  }
  const jay=group('Jay gravity training camp',4,85),jb=new Bricks(jay);
  disk('Jay round foundation',0,0,13,.32,.23,C.ivory,jay);disk('Jay blue activity floor',0,0,8.8,.55,.12,C.blue,jay);
  for(let i=0;i<6;i++)disk('Jay stepped circular blue bowl',0,0,8.2-i*.52,.68+i*.27,.28,i%2?'#65b6cb':'#318caf',jay);
  halfCanopy(jb,12,-.8*Math.PI,.38*Math.PI,C.blue);
  const spinner=new THREE.Group();spinner.name='Animated Jay spinning platform';jay.add(spinner);const js=new Bricks(spinner);
  js.cylinder(0,2.1,0,3.9,.22,'#a6d8df');js.cylinder(0,2.32,0,2.7,.3,C.blue);
  for(let i=0;i<10;i++){const a=i*Math.PI/5,p=js.at(0,0,0,a);p.box(0,2.25,5.8,1.5,.25,1.4,C.blue);p.box(0,2.5,6.35,1.5,.72,.22,C.blue);if(i%2===0)person(p,0,2.5,5.7,C.white,Math.PI);}
  for(let i=0;i<24;i++){const a=i*Math.PI/12,p=jb.at(Math.sin(a)*8.8,0,Math.cos(a)*8.8,a);p.box(0,.65,0,.12,2.1,.12,C.gold);p.box(0,2.76,0,2.35,.12,.12,C.gold);}
  js.finish();jb.finish();updates.push(t=>spinner.rotation.y=t*.00018);

  const playground=createDetailedTrainingCourt();playground.position.set(48,0,100);world.add(playground);

  const kai=group('Kai sky masters round ride',115,69),kb=new Bricks(kai);
  disk('Kai cream ride plinth',0,0,14,.32,.23,C.ivory,kai);disk('Kai green circular floor',0,0,11.6,.55,.08,'#b5ce8d',kai);
  halfCanopy(kb,13,-.4*Math.PI,.35*Math.PI);
  kb.cylinder(0,.63,0,2.3,1.1,C.blue);kb.cylinder(0,1.73,0,1.4,4.3,C.blue);
  for(let i=0;i<6;i++)kb.cylinder(0,6.03+i*.32,0,2.15-Math.abs(i-2)*.35,.33,C.blue);
  const rotor=new THREE.Group();rotor.name='Animated Kai flying arms';kai.add(rotor);const kr=new Bricks(rotor);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3,p=kr.at(0,0,0,a),color=[C.blue,C.red,'#e9ae29',C.green,C.blue,'#ed8f20'][i];p.beam(V(0,5.5,0),V(0,1.8,9),.36,.4,i%2?C.blue:C.gold);
    p.box(0,1.4,9,1.8,.5,3.8,color);p.box(0,1.72,8.4,4,.2,1.35,color);p.box(0,1.9,10.3,2.2,.5,.5,color);person(p,0,1.95,9,C.red);p.box(0,2.5,8,1.6,.12,.12,C.gold);
  }
  kr.finish();kb.finish();updates.push(t=>rotor.rotation.y=-t*.00013);
  const dojo=group('Ninjago small south dojo',85,117),dbuild=new Bricks(dojo);
  dbuild.box(0,.32,0,20,.23,12,C.ivory);dbuild.box(0,.55,0,19,6.1,11,C.cream);flatRoof(dbuild,21,13,6.7,C.black,C.red);
  dbuild.box(0,6.3,5.62,19,.26,.28,C.red);dbuild.box(0,1.05,5.6,19,.18,.23,C.red);
  for(const x of [-7,-3.5,0,4,7]){dbuild.box(x,1.3,5.63,2.1,3.2,.17,x<0?C.red:'#83bdc6');dbuild.box(x,4.5,5.7,2.2,.13,.2,C.ivory);}
  dbuild.box(0,1,-5.6,19,.18,.2,C.red);dbuild.at(9.7,0,1).box(0,4.8,0,3.5,.35,9,C.red);
  for(const x of [-7,-5.5])dbuild.at(x,6.94,-3.7,0,.55).stud(0,0,0,C.gold);
  sign(dojo,'忍者道场',0,5.47,5.83,7,.65,C.red);dbuild.finish();
  const eastPlay=group('Ninjago east climbing court',119,30),eb=new Bricks(eastPlay);
  eb.box(0,.32,0,12,.15,14,'#9fb675');for(const x of [-5,5])for(const z of [-6,6])eb.box(x,.47,z,.3,4.6,.3,C.red);
  for(const z of [-6,6])eb.box(0,5.07,z,11.5,.28,.55,C.red);
  for(let row=0;row<3;row++)for(let col=0;col<4;col++){const x=-3.5+col*2.3,z=-4+row*3.5;eb.box(x,.5,z,1.9,.6+row*.35,2,[C.green,C.gold,C.blue,C.red][(row+col)%4]);eb.at(x,1.1+row*.35,z,0,.5).stud(0,0,0,C.green);}
  eb.finish();
  // Small individual black parasols sit behind both rides and beside the training court.
  for(const [x,z]of[[-1,68],[7,67],[15,69],[97,62],[98,54],[105,48],[114,48],[123,50]]){
    const p=bricks.at(x,.32,z);p.box(0,0,0,.18,3.2,.18,C.red);hipRoof(p,3.7,3.7,3.2,C.black,.65,3);p.box(0,.55,0,2,.18,1.5,C.brown);
  }

  // Green dragon coaster: two tight turns and a long return, with visible brick sleepers.
  const dragon=group('Little dragon green coaster',0,0),db=new Bricks(dragon);
  const track=new THREE.CatmullRomCurve3([
    V(108,3,137),V(121,3,136),V(143,5,128),V(157,12,133),V(163,15,145),V(153,11,151),V(139,6,144),
    V(128,4,155),V(139,4,169),V(154,6,169),V(154,8,160),V(143,7,159),V(143,5,175),V(161,4,188),
    V(151,3,198),V(125,4,191),V(111,7,174),V(119,10,165),V(131,8,175),V(122,5,184),V(105,3,169),V(98,3,151),
  ],true,'catmullrom',.38);track.arcLengthDivisions=1800;
  const sideAt=(u:number)=>V().crossVectors(V(0,1,0),track.getTangentAt(u)).normalize();
  for(const side of [-1,1]){
    const points=Array.from({length:601},(_,i)=>track.getPointAt(i/600).addScaledVector(sideAt(i/600),side*.7));
    mesh('Little dragon continuous green rail',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points,true),800,.14,6,true),'#41813e',dragon);
  }
  for(let i=0;i<350;i++){
    const u=i/350,p=track.getPointAt(u),side=sideAt(u);db.beam(p.clone().addScaledVector(side,-.97),p.clone().addScaledVector(side,.97),.14,.18,C.gold);
    if(i%10===0){db.box(p.x,.1,p.z,1,.3,1,C.ivory);db.cylinder(p.x,.4,p.z,.16,p.y-.4,C.green);}
  }
  const station=group('Little dragon open red roof station',110,137),sb=new Bricks(station);
  sb.box(0,.32,-2.8,24,2.4,2.3,C.ivory);sb.box(0,.32,2.8,24,2.4,2.3,C.ivory);
  for(const x of [-11,-6,0,6,11])for(const z of [-3.5,3.5])sb.box(x,2.72,z,.3,3.5,.3,C.red);
  roof(sb,25,9,6.25,C.red,1.8);sign(station,'小龙飞车',0,5.2,4,10,1,C.green);sb.finish();
  const cars:THREE.Group[]=[];
  for(let i=0;i<5;i++){
    const car=new THREE.Group();car.name=i?'Little dragon passenger car':'Little dragon head car';dragon.add(car);cars.push(car);const b=new Bricks(car);
    b.box(0,.05,0,2.2,.5,3.3,C.green);b.box(0,.55,-1.15,1.9,.7,.35,C.red);person(b,0,.65,0,i%2?C.blue:C.red);b.box(0,1.1,.75,1.8,.12,.14,C.gold);
    if(i===0){b.box(0,.5,2,2,1.7,2,C.green);b.box(0,.6,3.1,1.6,.7,1.2,C.green);for(const x of [-.85,.85]){b.box(x,1.7,2.6,.22,.3,.5,C.white);b.box(x,1.8,2.82,.1,.14,.14,C.black);b.beam(V(x,2,1.7),V(x*1.4,3,1.2),.22,.22,C.gold);}for(let j=0;j<3;j++)b.box(0,2+j*.12,1.4-j*.6,.3,.4,.4,C.gold);}
    b.finish();
  }
  db.finish();updates.push(t=>cars.forEach((car,i)=>{const u=((t*.000023-i*.008)%1+1)%1,p=track.getPointAt(u),tangent=track.getTangentAt(u),right=sideAt(u),up=V().crossVectors(tangent,right).normalize();car.position.copy(p);car.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,tangent));}));

  // Clustered LEGO leaves and flower plates distinguish the pink garden from the outer woodland.
  const plantingClearance=paths.map(p=>({points:p.curve.getSpacedPoints(140),width:p.width}));
  function tree(x:number,z:number,s=1,cherry=false){
    if(riverPoints.some(p=>Math.hypot(p.x-x,p.z-z)<6.1+2*s))return false;
    if(plantingClearance.some(p=>p.points.some(q=>Math.hypot(q.x-x,q.z-z)<p.width/2+2.7*s)))return false;
    const b=bricks.at(x,.32,z,0,s),leaf=cherry?C.pink:'#62a14b';b.box(0,0,0,.45,cherry?5.3:3.8,.45,C.brown);
    for(let i=0;i<(cherry?10:8);i++){
      const a=i*2.4,spread=cherry?1.8:1.3,px=Math.cos(a)*spread,pz=Math.sin(a)*spread,y=(cherry?4.2:3.1)+i%3*.65;b.beam(V(0,cherry?2.8:2,0),V(px,y,pz),.2,.23,C.brown);
      b.box(px,y,pz,2,.65,1.8,leaf);b.box(px+.2,y+.65,pz,1.5,.55,1.3,cherry?'#f0b5d7':'#80b955');
      if(cherry)for(const dx of [-.6,.6])for(const dz of [-.5,.5])b.at(px+dx,y+.9,pz+dz,0,.45).stud(0,0,0,i%2?C.pink:'#f0b5d7');
      for(const dx of [-.55,.55])for(const dz of [-.45,.45])b.at(px+dx,y+.42,pz+dz,0,.43).stud(0,0,0,leaf);
    }
    return true;
  }
  for(const [x,z]of[[-8,40],[34,20],[40,48],[-19,80],[29,79],[75,130],[108,103],[124,12],[135,44],[114,119]]){
    if(tree(x,z,1.45,true))disk('Cherry tree planting bed',x,z,2.8,.325,.06,'#94b86a');
  }
  for(const [x,z]of[[-6,53],[4,51],[16,50]])if(tree(x,z,1.05,true))disk('North entry cherry planting bed',x,z,2.2,.39,.05,'#91b95d');
  disk('Jay garden island',4,85,15,.323,.018,'#a0be6b');disk('Kai garden island',115,69,16,.323,.018,'#a0be6b');
  slab('South dojo garden island',[[71,107],[97,107],[98,128],[76,131],[69,125]],.323,.018,'#a0be6b');
  for(let i=0;i<25;i++){tree(-38+Math.sin(i*1.7)*4,-19+i*4.5,1.45);tree(-47+Math.sin(i*2.2)*4,-22+i*4.6,1.3);}
  for(let i=0;i<28;i++){tree(147+Math.sin(i*1.4)*4,-12+i*4.6,1.1+i%3*.13);tree(-37+Math.sin(i*1.8)*4,-32+i*5.2,.95+i%3*.15);}
  for(let i=0;i<20;i++){tree(93+i*4.2,207+Math.sin(i)*3,1.1+i%3*.12);tree(177+Math.sin(i)*3,119+i*4.5,1.1+i%3*.13);}
  for(const [x,z]of[[20,57],[46,36],[43,60],[55,79],[89,51],[101,38],[85,81],[91,99],[111,107],[60,113],[29,98],[2,58]]){
    for(let i=0;i<3;i++)person(bricks,x+i*.7,.33,z+i%2*.8,[C.red,C.blue,C.white][i],i*1.7);
  }
  for(const [x,z]of[[25,49],[35,78],[88,69],[94,45],[22,96],[70,95]]){
    bricks.box(x,.33,z,2.6,.4,.8,C.black);bricks.box(x,.73,z,2.8,.12,1,C.brown);bricks.box(x,.85,z-.4,2.8,.55,.15,C.brown);
  }
  bricks.finish();
  return {world,update:(time:number)=>updates.forEach(update=>update(time))};
}
