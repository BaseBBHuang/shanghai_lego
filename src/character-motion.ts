import * as THREE from 'three';
import type { WalkSurface } from './park-navigation.ts';

export type MoveInput = { x: number; forward: number; running: boolean };
export const WALK_SPEED=5.2, RUN_SPEED=11.5;

/** Camera-relative four-way movement, normalized diagonals and short collision steps. */
export function createCharacterMotion(root: THREE.Object3D, surface: WalkSurface) {
  const direction=new THREE.Vector3(),forward=new THREE.Vector3(),right=new THREE.Vector3();
  return { update(input:MoveInput,camera:THREE.Camera,delta:number) {
    const dt=Math.min(Math.max(delta,0),.05);
    camera.getWorldDirection(forward);forward.y=0;
    if(forward.lengthSq()<.0001)forward.set(0,0,-1);else forward.normalize();
    right.set(-forward.z,0,forward.x);
    direction.copy(forward).multiplyScalar(input.forward).addScaledVector(right,input.x);
    if(direction.lengthSq()===0||dt===0)return 0;
    direction.normalize().multiplyScalar((input.running?RUN_SPEED:WALK_SPEED)*dt);
    const steps=Math.ceil(direction.length()/.16),dx=direction.x/steps,dz=direction.z/steps;
    let distance=0;
    function move(x:number,z:number) {
      const y=surface.heightAt(x,z,root.position.y);
      if(y===null)return false;
      distance+=Math.hypot(x-root.position.x,z-root.position.z);
      root.position.set(x,y,z);return true;
    }
    for(let i=0;i<steps;i++) {
      if(!move(root.position.x+dx,root.position.z+dz)) {
        // Slide along walls instead of stopping all motion on diagonal contact.
        if(dx)move(root.position.x+dx,root.position.z);
        if(dz)move(root.position.x,root.position.z+dz);
      }
    }
    if(distance>0) {
      const yaw=Math.atan2(direction.x,direction.z);
      const difference=Math.atan2(Math.sin(yaw-root.rotation.y),Math.cos(yaw-root.rotation.y));
      root.rotation.y+=difference*(1-Math.exp(-16*dt));
    }
    return distance;
  }};
}
