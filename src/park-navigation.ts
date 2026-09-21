import * as THREE from 'three';

export type WalkSurface = { heightAt(x: number, z: number, feet: number): number | null };
type Bounds = { minX: number; maxX: number; minZ: number; maxZ: number };
type Collider = { bounds: THREE.Box3; mesh?: THREE.Mesh; inverse?: THREE.Matrix4; matrix: THREE.Matrix4; box: THREE.Box3 };

/** A small spatial index for walking; never raycast the entire rendered park. */
export function createParkNavigation(root: THREE.Object3D, bounds: Bounds) {
  const cells = new Map<string, Collider[]>(), cellSize = 8;
  const local = new THREE.Matrix4(), world = new THREE.Matrix4();
  const material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide});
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
  root.updateMatrixWorld(true);
  function visit(object: THREE.Object3D) {
    if (!object.visible || object.userData.animated) return;
    if (object instanceof THREE.Mesh && object.name !== 'lego-stud') {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (materials.every(m => !m.transparent)) {
        const geometry=object.geometry;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        const box=geometry.boundingBox!;
        if (object instanceof THREE.InstancedMesh) {
          for(let i=0;i<object.count;i++) {
            object.getMatrixAt(i,local);world.multiplyMatrices(object.matrixWorld,local);
            const b=box.clone().applyMatrix4(world);
            if(b.max.y<-.1)continue;
            add({bounds:b,box,matrix:world.clone(),inverse:world.clone().invert()});
          }
        } else {
          const proxy=new THREE.Mesh(geometry,material);
          proxy.matrixWorld.copy(object.matrixWorld);proxy.matrixAutoUpdate=false;
          add({bounds:box.clone().applyMatrix4(object.matrixWorld),box,matrix:object.matrixWorld.clone(),mesh:proxy});
        }
      }
    }
    for(const child of object.children)visit(child);
  }
  visit(root);
  const raycaster=new THREE.Raycaster(), ray=new THREE.Ray(), origin=new THREE.Vector3(), hit=new THREE.Vector3();
  const down=new THREE.Vector3(0,-1,0), body=new THREE.Box3(), bodyLocal=new THREE.Box3();
  const hits: THREE.Intersection[]=[];
  function sample(x:number,z:number,feet:number) {
    let height=0;
    const step=.42, bodyHeight=1.8, head=feet+bodyHeight;
    body.min.set(x-.18,feet+step,z-.18);body.max.set(x+.18,head,z+.18);
    origin.set(x,feet+step,z);raycaster.set(origin,down);raycaster.far=step+1.2;
    for(const collider of cells.get(`${Math.floor(x/cellSize)}:${Math.floor(z/cellSize)}`)??[]) {
      const b=collider.bounds;
      if(x<b.min.x-.18||x>b.max.x+.18||z<b.min.z-.18||z>b.max.z+.18||b.min.y>head||b.max.y<feet-1.2)continue;
      if(collider.inverse) {
        if(b.max.y>feet+step && b.min.y<head && bodyLocal.copy(body).applyMatrix4(collider.inverse).intersectsBox(collider.box))return null;
        ray.copy(raycaster.ray).applyMatrix4(collider.inverse);
        if(ray.intersectBox(collider.box,hit)) {
          hit.applyMatrix4(collider.matrix);
          if(hit.y<=feet+step+.001&&hit.y>=feet-1.2)height=Math.max(height,hit.y);
        }
      } else {
        hits.length=0;
        // Include low ledges and floors. An overhead canopy stays above the player.
        raycaster.ray.origin.y=head;
        raycaster.far=bodyHeight+1.2;
        collider.mesh!.raycast(raycaster,hits);
        raycaster.ray.origin.y=feet+step;raycaster.far=step+1.2;
        for(const intersection of hits) {
          const y=intersection.point.y;
          if(y>feet+step+.001&&y<head)return null;
          if(y<=feet+step+.001&&y>=feet-1.2)height=Math.max(height,y);
        }
      }
    }
    return height;
  }
  const checked=new Set<Collider>(),cameraDirection=new THREE.Vector3();
  return { heightAt(x:number,z:number,feet:number) {
    if(x<bounds.minX+1||x>bounds.maxX-1||z<bounds.minZ+1||z>bounds.maxZ-1)return null;
    return sample(x,z,feet);
  }, cameraDistance(from:THREE.Vector3,to:THREE.Vector3) {
    cameraDirection.copy(to).sub(from);
    let distance=cameraDirection.length();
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
    return Math.max(.4,distance-.35);
  }};
}
