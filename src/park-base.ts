import * as THREE from 'three';
import polygonClipping, { type Pair, type Polygon } from 'polygon-clipping';
import { Bricks, palette as C } from './bricks';

/** A compact rectangle enclosing every district, river and entrance forecourt. */
export const PARK_OUTLINE: readonly Pair[] = [
  [-246,-334],[244,-334],[244,72],[-246,72],
];
export const PARK_BOUNDS = {
  minX: Math.min(...PARK_OUTLINE.map(p=>p[0])),
  maxX: Math.max(...PARK_OUTLINE.map(p=>p[0])),
  minZ: Math.min(...PARK_OUTLINE.map(p=>p[1])),
  maxZ: Math.max(...PARK_OUTLINE.map(p=>p[1])),
};

export function insideParkBase(x:number,z:number) {
  let inside=false;
  for(let i=0,j=PARK_OUTLINE.length-1;i<PARK_OUTLINE.length;j=i++){
    const [ax,az]=PARK_OUTLINE[i],[bx,bz]=PARK_OUTLINE[j];
    if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
  }
  return inside;
}

/** Trim the plate geometry and studs to the reduced rectangular boundary. */
export function createParkBase() {
  const root=new THREE.Group();root.name='Cropped LEGO park base';
  const b=new Bricks(root),outline:Polygon=[PARK_OUTLINE.map(p=>[...p] as Pair)];
  const shape=(ring:readonly Pair[])=>new THREE.Shape(ring.map(([x,z])=>new THREE.Vector2(x,-z)));
  const slab=(name:string,shapes:THREE.Shape[],y:number,depth:number,color:string)=>{
    const geometry=new THREE.ExtrudeGeometry(shapes,{depth,bevelEnabled:false});geometry.rotateX(-Math.PI/2);
    const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.58}));
    mesh.name=name;mesh.position.y=y;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
  };
  slab('Trimmed base foundation',[shape(PARK_OUTLINE)],-2.6,1.3,C.forest);
  const cutTiles:THREE.Shape[]=[];
  const {minX,maxX,minZ,maxZ}=PARK_BOUNDS;
  for(let x=Math.floor(minX/12)*12+6;x<maxX+6;x+=12)for(let z=Math.floor(minZ/12)*12+6;z<maxZ+6;z+=12){
    const tile:Pair[]=[[x-5.96,z-5.96],[x+5.96,z-5.96],[x+5.96,z+5.96],[x-5.96,z+5.96]];
    const clipped=polygonClipping.intersection(outline,[tile]);
    if(!clipped.length)continue;
    if(tile.every(([px,pz])=>insideParkBase(px,pz)))b.brick(x,-1.3,z,6,6,C.green,1.3);
    else {
      clipped.forEach(([ring])=>cutTiles.push(shape(ring)));
      for(let dx=-5;dx<=5;dx+=2)for(let dz=-5;dz<=5;dz+=2){
        // Keep each whole stud inside the trimmed plate edges.
        if([[-.65,-.65],[-.65,.65],[.65,-.65],[.65,.65]].every(([sx,sz])=>insideParkBase(x+dx+sx,z+dz+sz)))b.stud(x+dx,-.035,z+dz,C.green);
      }
    }
  }
  slab('Cut edge baseplates',cutTiles,-1.265,1.23,C.green);
  // Carry the coloured edge stripe around the new perimeter.
  for(let i=0;i<PARK_OUTLINE.length;i++){
    const [ax,az]=PARK_OUTLINE[i],[bx,bz]=PARK_OUTLINE[(i+1)%PARK_OUTLINE.length];
    const length=Math.hypot(bx-ax,bz-az),count=Math.ceil(length/6),yaw=Math.atan2(-(bz-az),bx-ax);
    for(let j=0;j<count;j++){
      const u=(j+.5)/count;
      b.at(ax+(bx-ax)*u,-2.4,az+(bz-az)*u,yaw).box(0,0,0,length/count-.08,.65,.2,j%2?C.yellow:C.blue);
    }
  }
  b.finish();return root;
}
