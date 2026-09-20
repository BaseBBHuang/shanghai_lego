import * as THREE from 'three';
import { Bricks } from './bricks';

/** The established Monkie Kid woodland, shared by neighbouring districts. */
export function createParkTrees(root:THREE.Group,bricks:Bricks){
  const foliage:{p:THREE.Vector3;s:THREE.Vector3;c:THREE.Color}[]=[];
  function tree(x:number,z:number,s=1,conifer=false,y=.12){
    bricks.cylinder(x,y,z,.17*s,2.6*s,'#97845c');
    for(let i=0;i<(conifer?5:7);i++){
      const angle=i*2.4,r=conifer?1.45-i*.22:1.25;
      foliage.push({p:new THREE.Vector3(x+(conifer?0:Math.cos(angle)*.66*s),y-.12+(conifer?2.3+i*.75:3.1+i%3*.5)*s,z+(conifer?0:Math.sin(angle)*.66*s)),s:new THREE.Vector3(r*s,(conifer?1.9:1.4)*s,r*s),c:new THREE.Color(i%2?'#7eb64c':'#619e46')});
    }
  }
  function finish(name='Park clustered woodland'){
    if(!foliage.length)return;
    const leaves=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshStandardMaterial({roughness:.92}),foliage.length);
    foliage.forEach((f,i)=>{leaves.setMatrixAt(i,new THREE.Matrix4().compose(f.p,new THREE.Quaternion(),f.s));leaves.setColorAt(i,f.c);});
    leaves.name=name;leaves.castShadow=leaves.receiveShadow=true;root.add(leaves);
  }
  return {tree,finish};
}
