import { finishWork } from './loading-work';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { HEARTLAKE_ROADS, overlapsMonkieDistrict } from './layout';
import { createHeartlakeRiverCurve } from './river-layout';
export { createHeartlakeRiverCurve } from './river-layout';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
type Point=readonly [number,number];
const C={grass:'#86b853',cream:'#fff5d8',blue:'#2286bb',white:'#fff9e6'};
function curve(points:readonly Point[],closed=false){
  const c=new THREE.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),closed,'catmullrom',.34);c.arcLengthDivisions=1200;return c;
}

export function createHeartlakeGarden(road:THREE.CatmullRomCurve3,railway:THREE.CatmullRomCurve3,roadHeight:(x:number,z:number)=>number) { return finishWork(prepareHeartlakeGarden(road,railway,roadHeight)); }

export function* prepareHeartlakeGarden(road:THREE.CatmullRomCurve3,railway:THREE.CatmullRomCurve3,roadHeight:(x:number,z:number)=>number){
  yield 0;
  const world=new THREE.Group();yield 0.02857143;
  world.name='Heartlake connected river garden';
  yield 0.05714286;
  const b=new Bricks(world),materials=new Map<string,THREE.MeshStandardMaterial>();
  function mesh(name:string,g:THREE.BufferGeometry,color:string){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.85,side:THREE.DoubleSide,shadowSide:THREE.BackSide}));
    const m=new THREE.Mesh(g,materials.get(color)!);m.name=name;m.receiveShadow=true;world.add(m);return m;
  }
  function patch(name:string,points:readonly Point[],y:number,color:string){
    const outline=curve(points,true).getPoints(points.length*12),shape=new THREE.Shape();
    outline.forEach((p,i)=>i?shape.lineTo(p.x,-p.z):shape.moveTo(p.x,-p.z));shape.closePath();
    const geometry=new THREE.ShapeGeometry(shape);geometry.rotateX(-Math.PI/2);
    const m=mesh(name,geometry,color);m.position.y=y;return m;
  }
  function ribbon(name:string,c:THREE.Curve<THREE.Vector3>,width:number|((u:number)=>number),height:number|((p:THREE.Vector3)=>number),color:string){
    const positions:number[]=[],indices:number[]=[],steps=500;
    for(let i=0;i<=steps;i++){
      const u=i/steps,p=c.getPointAt(u),t=c.getTangentAt(u),w=typeof width==='number'?width:width(u);
      for(const side of [-1,1]){
        const q=V(p.x+t.z*w/2*side,0,p.z-t.x*w/2*side);
        positions.push(q.x,typeof height==='number'?height:height(q),q.z);
      }
      if(i<steps){const k=i*2;indices.push(k,k+2,k+1,k+1,k+2,k+3);}
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();
    return mesh(name,g,color);
  }
  function distance(points:THREE.Vector3[],x:number,z:number){
    let result=Infinity;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],q=points[i],dx=q.x-a.x,dz=q.z-a.z,length=dx*dx+dz*dz;
      const t=length?THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.z)*dz)/length,0,1):0;
      result=Math.min(result,Math.hypot(x-a.x-t*dx,z-a.z-t*dz));
    }
    return result;
  }
  yield 0.08571429;
  const river=createHeartlakeRiverCurve(),riverSamples=river.getSpacedPoints(600);
  yield 0.11428571;
  const roadSamples=road.getSpacedPoints(650),railSamples=railway.getSpacedPoints(650);
  yield 0.14285714;
  patch('Continuous garden lawn',[[-58,60],[-73,79],[-82,104],[-65,133],[-49,152],[-26,162],[-12,188],[-9,219],[18,224],[36,213],[39,180],[38,160],[57,150],[73,133],[74,102],[66,76],[64,46],[36,54],[12,56],[-30,58]],-.07,C.grass);
  yield 0.17142857;
  ribbon('Road outer grass verge',road,HEARTLAKE_ROADS.pavementWidth+4.5,-.06,C.grass);
  // Creative World owns the complete water surface and the boats on this same centreline.
  yield 0.2;
  for(let i=3;i<145;i++){yield 0.2;
    const u=i/148,p=river.getPointAt(u),t=river.getTangentAt(u),n=V(t.z,0,-t.x),offset=Math.sin(i*2.4)*2;
    const a=p.clone().addScaledVector(n,offset).addScaledVector(t,-.6),q=p.clone().addScaledVector(n,offset).addScaledVector(t,.9);
    a.y=q.y=.205;b.beam(a,q,.016,.035,i%3?'#72d0e7':'#a7e2ef');
  }

  yield 0.22857143;
  const paths:{curve:THREE.CatmullRomCurve3;width:number}[]=[];
  function path(name:string,points:readonly Point[],width:number,y=.32){
    const c=curve(points);paths.push({curve:c,width});ribbon(name,c,width,y,C.cream);return c;
  }
  yield 0.25714286;
  path('Miniature to Creative World promenade',[[-22,96],[-29,103],[-36,116],[-39,131],[-47,147],[-59,155]],5.8);
  yield 0.28571429;
  path('Bridge garden fork',[[-39,131],[-27,139],[-14,150]],5.6);
  yield 0.31428571;
  path('Bridge island to exhibit hall',[[-14,150],[-28,157],[-43,160],[-59,155]],5.6);
  yield 0.34285714;
  path('Roadside bridge approach',[[33,181],[37,183],[41,182],[43,179]],6.2);
  yield 0.37142857;
  path('Miniature riverside lookout',[[-32,108],[-23,112],[-18,104],[-23,99]],2.8);
  yield 0.4;
  path('Inner woodland garden loop',[[-37,120],[-29,122],[-26,130],[-31,137]],2.5);
  yield 0.42857143;
  patch('Bridge outer landing',[[30,179],[34,177],[38,179],[39,183],[35,186],[31,184]],.315,C.cream);
  // Blue rails follow a shallow raised deck; its low ends meet the cream paths flush.
  yield 0.45714286;
  const bridge=curve([[-14,150],[-2.25,157.75],[9.5,165.5],[21.25,173.25],[33,181]]);
  yield 0.48571429;
  const deckHeight=(u:number)=>.32+3.8*THREE.MathUtils.smoothstep(Math.min(u,1-u),0,.2);
  yield 0.51428571;
  const deck=ribbon('Diagonal garden footbridge deck',bridge,6.2,p=>{
    const a=bridge.points[0],q=bridge.points[4],u=THREE.MathUtils.clamp(((p.x-a.x)*(q.x-a.x)+(p.z-a.z)*(q.z-a.z))/a.distanceToSquared(q),0,1);
    return deckHeight(u);
  },C.cream);yield 0.54285714;
  deck.castShadow=true;
  yield 0.57142857;
  paths.push({curve:bridge,width:6.2});
  yield 0.6;
  const bridgeSteps=48;
  yield 0.62857143;
  for(let i=0;i<=bridgeSteps;i++){yield 0.62857143;
    const u=i/bridgeSteps,p=bridge.getPointAt(u),t=bridge.getTangentAt(u),n=V(t.z,0,-t.x);
    for(const side of [-1,1]){
      const a=p.clone().addScaledVector(n,side*3.02);a.y=deckHeight(u);
      b.cylinder(a.x,a.y,a.z,.07,1.12,C.blue);
      if(i<bridgeSteps){
        const v=(i+1)/bridgeSteps,q=bridge.getPointAt(v),nextT=bridge.getTangentAt(v);q.addScaledVector(V(nextT.z,0,-nextT.x),side*3.02);
        for(const h of [.42,1.12]){a.y=deckHeight(u)+h;q.y=deckHeight(v)+h;b.beam(a,q,.08,.08,C.blue);}
        a.y=deckHeight(u)-.18;q.y=deckHeight(v)-.18;b.beam(a,q,.36,.22,C.white);
      }
    }
  }
  yield 0.65714286;
  for(const u of [.07,.93]){yield 0.65714286;
    const p=bridge.getPointAt(u);b.box(p.x,.11,p.z,.7,deckHeight(u)-.3,4.7,'#c9c9b3');
  }
  yield 0.68571429;
  const pathSamples=paths.map(p=>({points:p.curve.getSpacedPoints(150),width:p.width}));
  function clear(x:number,z:number,r:number){
    if(overlapsMonkieDistrict(x,z,r))return false;
    if(distance(roadSamples,x,z)<HEARTLAKE_ROADS.pavementWidth/2+r||distance(railSamples,x,z)<1.5+r)return false;
    if(distance(riverSamples,x,z)<5.7+r)return false;
    if(pathSamples.some(p=>distance(p.points,x,z)<p.width/2+r))return false;
    if(x>-14-r&&x<8+r&&z>61-r&&z<72+r)return false;
    if(x>-34-r&&x<0+r&&z>80-r&&z<99+r)return false;
    if(x>15-r&&x<25+r&&z>50-r&&z<65+r)return false;
    return true;
  }
  yield 0.71428571;
  const crowns:{p:THREE.Vector3;s:THREE.Vector3;color:THREE.Color}[]=[];
  yield 0.74285714;
  const cones:{p:THREE.Vector3;s:THREE.Vector3;color:THREE.Color}[]=[];
  yield 0.77142857;
  const planted:THREE.Vector3[]=[];
  function tree(x:number,z:number,s:number,kind:number){
    if(!clear(x,z,1.6*s)||planted.some(p=>Math.hypot(p.x-x,p.z-z)<2.15*s))return;
    planted.push(V(x,0,z));b.cylinder(x,.1,z,.14*s,2.7*s,'#a29868');
    if(kind===0){
      for(let j=0;j<4;j++)cones.push({p:V(x,(2.3+j*.92)*s,z),s:V((1.8-j*.3)*s,2.75*s,(1.8-j*.3)*s),color:new THREE.Color(j%2?'#6ba948':'#589947')});
    }else if(kind===1){
      for(let j=0;j<4;j++)crowns.push({p:V(x+Math.sin(j*3)*.17*s,(2.4+j*.77)*s,z),s:V((1.1-j*.16)*s,1.6*s,(1.1-j*.16)*s),color:new THREE.Color(j%2?'#86b950':'#74ad48')});
    }else{
      for(let j=0;j<7;j++){const a=j*2.4;crowns.push({p:V(x+Math.cos(a)*.65*s,(2.8+j%3*.45)*s,z+Math.sin(a)*.65*s),s:V(1.25*s,1.38*s,1.25*s),color:new THREE.Color(j%3?'#76ae46':'#8dbb56')});}
    }
  }
  // Irregular groves frame the river, leaving the miniature models and all junctions open.
  yield 0.8;
  for(const [cx,cz,rx,rz,count] of [[21,89,7,17,24],[23,121,13,16,48],[-18,119,10,15,32],[-43,109,8,18,30],[-51,143,11,11,25],[-57,70,14,8,23],[49,79,10,5,12],[48,118,6,13,18],[-69,97,10,16,22],[-27,64,6,5,12],[15,72,5,5,10],[14,154,8,12,32],[17,181,10,21,40],[19,207,9,10,18]] as const){yield 0.8;
    for(let i=0;i<count;i++){
      const a=i*2.399963,r=Math.sqrt((i+.5)/count),x=cx+Math.cos(a)*rx*r,z=cz+Math.sin(a)*rz*r;
      tree(x,z,.78+(i*7%9)*.075,i%5);
    }
  }
  function foliage(name:string,g:THREE.BufferGeometry,items:typeof crowns){
    const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({roughness:.92}),items.length);
    items.forEach((v,i)=>{m.setMatrixAt(i,new THREE.Matrix4().compose(v.p,new THREE.Quaternion(),v.s));m.setColorAt(i,v.color);});
    m.name=name;m.castShadow=true;m.receiveShadow=true;world.add(m);
  }
  yield 0.82857143;
  foliage('River garden broadleaf and cypress crowns',new THREE.IcosahedronGeometry(1,2),crowns);
  yield 0.85714286;
  foliage('River garden layered conifers',new THREE.ConeGeometry(1,1,9),cones);
  yield 0.88571429;
  for(let i=0,n=Math.floor(road.getLength()/9);i<=n;i++){yield 0.88571429;
    const p=road.getPointAt(i/n),t=road.getTangentAt(i/n);
    if(p.z<63||p.z>140||distance(railSamples,p.x,p.z)<3)continue;
    for(const side of [-1,1]){
      const q=p.clone().addScaledVector(V(t.z,0,-t.x),side*3.75);
      if(pathSamples.some(path=>distance(path.points,q.x,q.z)<path.width/2+.4))continue;
      const y=roadHeight(q.x,q.z);b.cylinder(q.x,y,q.z,.055,3.7,'#c4c3a3');b.cylinder(q.x,y+3.7,q.z,.18,.3,C.white);b.cylinder(q.x,y+4,q.z,.26,.065,'#eed86c');
    }
  }
  yield 0.91428571;
  for(const [x,z,yaw] of [[-33,115,.4],[-32,136,-.7],[32,107,-.8]] as const){yield 0.91428571;
    const seat=b.at(x,.32,z,yaw);seat.box(0,.38,0,1.9,.14,.65,'#deb96c');seat.box(0,.65,-.29,1.9,.45,.1,'#deb96c');
    for(const dx of [-.65,.65])seat.box(dx,0,0,.13,.4,.55,C.blue);
  }
  yield 0.94285714;
  b.finish();

  yield 0.97142857;
  return {world,obstructsLandscape:(x:number,z:number,padding=0)=>distance(riverSamples,x,z)<5.7+padding||pathSamples.some(p=>distance(p.points,x,z)<p.width/2+padding)};
}
