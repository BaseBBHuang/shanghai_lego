import * as THREE from 'three';
import { OBB } from 'three/examples/jsm/math/OBB.js';
import { finishWork } from './loading-work.ts';

export type WalkSurface = { heightAt(x: number, z: number, feet: number): number | null };
type Bounds = { minX: number; maxX: number; minZ: number; maxZ: number };
type Collider = { bounds: THREE.Box3; mesh?: THREE.Mesh; inverse?: THREE.Matrix4; matrix: THREE.Matrix4; box: THREE.Box3; paving: boolean; forbidden: boolean };
// Decorative platform lips can span two of the model's .59-unit stair risers.
const STEP_HEIGHT=1.2, MAX_DROP=1.2, BODY_HEIGHT=1.8, RADIUS=.18, SKIN=.08;
const FOOTPRINT=[[0,0],[-RADIUS,0],[RADIUS,0],[0,-RADIUS],[0,RADIUS],[-RADIUS,-RADIUS],[-RADIUS,RADIUS],[RADIUS,-RADIUS],[RADIUS,RADIUS],[-RADIUS/2,0],[RADIUS/2,0],[0,-RADIUS/2],[0,RADIUS/2]];

/** A small spatial index for walking; never raycast the entire rendered park. */
export function createParkNavigation(root: THREE.Object3D, bounds: Bounds) {
  return finishWork(prepareParkNavigation(root, bounds));
}
export function* prepareParkNavigation(root: THREE.Object3D, bounds: Bounds) {
  const cells = new Map<string, Collider[]>(), cellSize = 8;
  const local = new THREE.Matrix4(), world = new THREE.Matrix4();
  const material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide});
  const surfaceColor = new THREE.Color();
  function isForbidden(object: THREE.Mesh) {
    if (object.userData.walkable !== undefined) return object.userData.walkable === false;
    const name = object.name.toLowerCase();
    if (/bridge|walkway|promenade|forecourt|apron|pavement|road|street|path|plaza|terrace|paving|deck|stairs|step|ramp|platform|coping/.test(name)) return false;
    return /water|river|lake|lagoon|moat|swimming|pool|basin|grass|lawn|planting|landscaped|woodland|trackbed|rail/.test(name);
  }
  function isPaving(object: THREE.Mesh, instance?: number) {
    if (object.userData.walkable !== undefined) return object.userData.walkable === true;
    const name = object.name.toLowerCase();
    // Water, planted ground and ride tracks are never pedestrian shortcuts.
    if (/water|river|lagoon|moat|swimming|grass|lawn|foliage|railway|track/.test(name) && !/bridge|walkway|promenade|forecourt|apron|pavement|road/.test(name)) return false;
    const mat = Array.isArray(object.material) ? object.material[0] : object.material;
    if (!('color' in mat)) return false;
    surfaceColor.copy((mat as THREE.MeshStandardMaterial).color);
    if (object instanceof THREE.InstancedMesh && instance !== undefined && object.instanceColor) object.getColorAt(instance, surfaceColor);
    const {r,g,b} = surfaceColor;
    // Cream, sand, peach and neutral paving; excludes blue water and green beds
    // even when they are instances in the same brick batch as a path.
    return r > .3 && g > .22 && b > .12 && r >= g * .9 && g >= b * .86;
  }
  function add(collider: Collider) {
    const b = collider.bounds;
    if (b.max.y < -.1) return;
    for (let x=Math.floor(b.min.x/cellSize);x<=Math.floor(b.max.x/cellSize);x++) {
      for (let z=Math.floor(b.min.z/cellSize);z<=Math.floor(b.max.z/cellSize);z++) {
        const key=`${x}:${z}`;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key)!.push(collider);
      }
    }
  }
  let processed = 0, total = 0;
  root.traverse(object => { total += object instanceof THREE.InstancedMesh ? object.count : 1; });
  function* addMesh(object:THREE.Mesh,box:THREE.Box3): Generator<number, void> {
    const geometry=object.geometry,matrix=object.matrixWorld.clone(),b=box.clone().applyMatrix4(matrix);
    const count=geometry.index?.count??geometry.getAttribute('position').count;
    const proxy=(geometry:THREE.BufferGeometry)=>{
      // Collision queries only need positions and indices. Do not retain UVs,
      // normals and other rendering buffers of meshes replaced by static batches.
      const collision=new THREE.BufferGeometry();
      collision.setAttribute('position',geometry.getAttribute('position'));collision.setIndex(geometry.index);
      collision.boundingBox=geometry.boundingBox;collision.boundingSphere=geometry.boundingSphere;
      const mesh=new THREE.Mesh(collision,material);mesh.matrixWorld.copy(matrix);mesh.matrixAutoUpdate=false;return mesh;
    };
    if(count<768||Math.max(b.max.x-b.min.x,b.max.z-b.min.z)<=cellSize*2) {
      add({bounds:b,box,matrix,paving:isPaving(object),forbidden:isForbidden(object),mesh:proxy(geometry),inverse:geometry.type==='BoxGeometry'?matrix.clone().invert():undefined});
      return;
    }
    // Long paths can contain thousands of triangles. Index their triangles once
    // so additional foot probes never scan an entire park-wide road or river.
    const chunks=new Map<string,number[]>(),position=geometry.getAttribute('position');
    const points=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],triangleBounds=new THREE.Box3();
    for(let i=0;i<count;i+=3) {
      if (i % 768 === 0) yield processed / total;
      const indices=[0,1,2].map(j=>geometry.index?geometry.index.getX(i+j):i+j);
      indices.forEach((index,j)=>points[j].fromBufferAttribute(position,index).applyMatrix4(matrix));
      triangleBounds.setFromPoints(points);
      for(let x=Math.floor(triangleBounds.min.x/cellSize);x<=Math.floor(triangleBounds.max.x/cellSize);x++) {
        for(let z=Math.floor(triangleBounds.min.z/cellSize);z<=Math.floor(triangleBounds.max.z/cellSize);z++) {
          const key=`${x}:${z}`;
          if(!chunks.has(key))chunks.set(key,[]);
          chunks.get(key)!.push(...indices);
        }
      }
    }
    if(!geometry.boundingSphere)geometry.computeBoundingSphere();
    for(const [key,indices] of chunks) {
      const [x,z]=key.split(':').map(Number),part=new THREE.BufferGeometry();
      part.setAttribute('position',position);part.setIndex(indices);
      part.boundingBox=box;part.boundingSphere=geometry.boundingSphere;
      const bounds=b.clone();
      bounds.min.x=Math.max(bounds.min.x,x*cellSize);bounds.max.x=Math.min(bounds.max.x,(x+1)*cellSize);
      bounds.min.z=Math.max(bounds.min.z,z*cellSize);bounds.max.z=Math.min(bounds.max.z,(z+1)*cellSize);
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key)!.push({bounds,box,matrix,paving:isPaving(object),forbidden:isForbidden(object),mesh:proxy(part)});
    }
  }
  root.updateMatrixWorld(true);
  function* visit(object: THREE.Object3D): Generator<number, void> {
    if (!object.visible || object.userData.animated) return;
    if (object instanceof THREE.Mesh && object.name !== 'lego-stud') {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (materials.every(m => !m.transparent)) {
        const geometry=object.geometry;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        const box=geometry.boundingBox!;
        if (object instanceof THREE.InstancedMesh) {
          for(let i=0;i<object.count;i++) {
            processed++;
            if (i % 256 === 255) yield processed / total;
            object.getMatrixAt(i,local);world.multiplyMatrices(object.matrixWorld,local);
            const b=box.clone().applyMatrix4(world);
            if(b.max.y<-.1)continue;
            add({bounds:b,box,matrix:world.clone(),inverse:world.clone().invert(),paving:isPaving(object,i),forbidden:isForbidden(object)});
          }
        } else {
          yield* addMesh(object,box);
        }
      }
    }
    if (!(object instanceof THREE.InstancedMesh)) processed++;
    yield processed / total;
    for(const child of object.children) yield* visit(child);
  }
  yield* visit(root);
  const raycaster=new THREE.Raycaster(), ray=new THREE.Ray(), origin=new THREE.Vector3(), hit=new THREE.Vector3();
  const down=new THREE.Vector3(0,-1,0), body=new THREE.Box3(), orientedBody=new OBB();
  const normal=new THREE.Vector3(),normalMatrix=new THREE.Matrix3();
  const hits: THREE.Intersection[]=[];
  const nearby:Collider[]=[],seen=new Set<Collider>();
  function collect(x:number,z:number,feet:number) {
    nearby.length=0;seen.clear();
    // Include adjacent cells when a foot or shoulder straddles the cell boundary.
    for(let cx=Math.floor((x-RADIUS)/cellSize);cx<=Math.floor((x+RADIUS)/cellSize);cx++) {
      for(let cz=Math.floor((z-RADIUS)/cellSize);cz<=Math.floor((z+RADIUS)/cellSize);cz++) {
        for(const collider of cells.get(`${cx}:${cz}`)??[]) {
          if(seen.has(collider))continue;seen.add(collider);
          const b=collider.bounds;
          if(x<b.min.x-RADIUS||x>b.max.x+RADIUS||z<b.min.z-RADIUS||z>b.max.z+RADIUS||b.min.y>feet+STEP_HEIGHT+BODY_HEIGHT||b.max.y<feet-MAX_DROP)continue;
          nearby.push(collider);
        }
      }
    }
  }
  function groundAt(x:number,z:number,feet:number,pedestrian=false) {
    // Ground level remains the fallback near the base, never below a high bridge.
    let height=-Infinity, paving=false, forbidden=false;
    function support(y:number,collider:Collider) {
      if(y<=feet+STEP_HEIGHT+.001&&y>=feet-MAX_DROP&&y>height+.001){height=y;paving=collider.paving;forbidden=collider.forbidden;}
      else if(Math.abs(y-height)<=.001){paving ||= collider.paving;forbidden &&= collider.forbidden;}
    }
    origin.set(x,feet+STEP_HEIGHT+.001,z);raycaster.set(origin,down);raycaster.far=STEP_HEIGHT+MAX_DROP+.002;
    for(const collider of nearby) {
      const b=collider.bounds;
      if(x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z||b.min.y>origin.y||b.max.y<feet-MAX_DROP)continue;
      if(collider.inverse) {
        ray.copy(raycaster.ray).applyMatrix4(collider.inverse);
        if(ray.intersectBox(collider.box,hit)) {
          // Only top-facing surfaces are footholds; an underside is not a step.
          const box=collider.box;
          let nearest=Infinity;
          for(const axis of ['x','y','z'] as const)for(const side of [-1,1]) {
            const distance=Math.abs(hit[axis]-(side<0?box.min[axis]:box.max[axis]));
            if(distance<nearest){nearest=distance;normal.set(0,0,0);normal[axis]=side;}
          }
          normal.applyMatrix3(normalMatrix.setFromMatrix4(collider.inverse).transpose()).normalize();
          if(normal.y<.5)continue;
          hit.applyMatrix4(collider.matrix);
          support(hit.y,collider);
        }
      } else {
        hits.length=0;
        collider.mesh!.raycast(raycaster,hits);
        normalMatrix.getNormalMatrix(collider.matrix);
        for(const intersection of hits) {
          const y=intersection.point.y;
          // Some road ribbons use reverse winding and double-sided materials.
          if(!intersection.face||Math.abs(normal.copy(intersection.face.normal).applyMatrix3(normalMatrix).normalize().y)<.5)continue;
          support(y,collider);
        }
      }
    }
    if (!Number.isFinite(height)) return !pedestrian && feet <= MAX_DROP ? 0 : -Infinity;
    return (pedestrian ? !paving : forbidden) ? -Infinity : height;
  }
  function hasClearance(x:number,z:number,height:number) {
    body.min.set(x-RADIUS,height+SKIN,z-RADIUS);body.max.set(x+RADIUS,height+BODY_HEIGHT,z+RADIUS);
    for(const collider of nearby) {
      if(!body.intersectsBox(collider.bounds))continue;
      if(collider.inverse) {
        // Test the oriented brick itself, not an enlarged local bounding box of
        // the player; the latter falsely intersects sloping bridge beams.
        orientedBody.fromBox3(collider.box).applyMatrix4(collider.matrix);
        collider.box.getCenter(orientedBody.center).applyMatrix4(collider.matrix);
        if(orientedBody.intersectsBox3(body))return false;
      } else {
        for(const [dx,dz] of FOOTPRINT) {
          const px=x+dx,pz=z+dz,b=collider.bounds;
          if(px<b.min.x||px>b.max.x||pz<b.min.z||pz>b.max.z)continue;
          origin.set(px,body.max.y,pz);raycaster.set(origin,down);raycaster.far=BODY_HEIGHT-SKIN;
          hits.length=0;collider.mesh!.raycast(raycaster,hits);
          if(hits.length)return false;
        }
      }
    }
    return true;
  }
  const checked=new Set<Collider>(),cameraDirection=new THREE.Vector3();
  return { heightAt(x:number,z:number,feet:number) {
    if(x<bounds.minX+1||x>bounds.maxX-1||z<bounds.minZ+1||z>bounds.maxZ-1)return null;
    collect(x,z,feet);
    let height=groundAt(x,z,feet);
    // Level ground usually needs one probe. At an edge, seam or step, find the
    // highest reachable support under the feet before checking the raised body.
    if(height>=feet-SKIN&&Number.isFinite(height)&&hasClearance(x,z,height))return height;
    for(let i=1;i<FOOTPRINT.length;i++)height=Math.max(height,groundAt(x+FOOTPRINT[i][0],z+FOOTPRINT[i][1],feet));
    return Number.isFinite(height)&&hasClearance(x,z,height)?height:null;
  }, visitorHeightAt(x:number,z:number,feet:number) {
    if(x<bounds.minX+1||x>bounds.maxX-1||z<bounds.minZ+1||z>bounds.maxZ-1)return null;
    collect(x,z,feet);
    const height=groundAt(x,z,feet,true);
    return Number.isFinite(height)&&hasClearance(x,z,height)?height:null;
  }, cameraDistance(from:THREE.Vector3,to:THREE.Vector3) {
    cameraDirection.copy(to).sub(from);
    let distance=cameraDirection.length();
    const requestedDistance=distance;
    if(distance===0)return 0;
    cameraDirection.normalize();raycaster.set(from,cameraDirection);raycaster.far=distance;
    checked.clear();
    for(let x=Math.floor(Math.min(from.x,to.x)/cellSize);x<=Math.floor(Math.max(from.x,to.x)/cellSize);x++) {
      for(let z=Math.floor(Math.min(from.z,to.z)/cellSize);z<=Math.floor(Math.max(from.z,to.z)/cellSize);z++) {
        for(const collider of cells.get(`${x}:${z}`)??[]) {
          if(checked.has(collider))continue;checked.add(collider);
          if(!raycaster.ray.intersectsBox(collider.bounds))continue;
          if(collider.inverse) {
            ray.copy(raycaster.ray).applyMatrix4(collider.inverse);
            if(ray.intersectBox(collider.box,hit))distance=Math.min(distance,hit.applyMatrix4(collider.matrix).distanceTo(from));
          } else {
            hits.length=0;collider.mesh!.raycast(raycaster,hits);
            for(const intersection of hits)distance=Math.min(distance,intersection.distance);
          }
        }
      }
    }
    return distance < requestedDistance ? Math.max(.4,distance-.35) : requestedDistance;
  }};
}
