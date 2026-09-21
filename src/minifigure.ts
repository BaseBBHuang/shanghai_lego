import * as THREE from 'three';
import { Bricks, palette as C } from './bricks';
import { markAnimated } from './scene-performance';
import { VISITOR_SCALE } from './visitor-geometry';

/** Articulated ABS minifigure, facing local +Z. */
export function createMinifigure() {
  const root=new THREE.Group();root.name='Your LEGO explorer';root.visible=false;
  // The same body scale as every visitor; only the cap extends above the head.
  const body=new THREE.Group();root.add(body);body.scale.setScalar(VISITOR_SCALE);
  const plastic=(color:string)=>new THREE.MeshPhysicalMaterial({color,roughness:.28,clearcoat:.32,clearcoatRoughness:.23});
  const yellow=plastic(C.yellow),red=plastic(C.red),black=plastic(C.black);
  function mesh(parent:THREE.Object3D,geometry:THREE.BufferGeometry,material:THREE.Material,x:number,y:number,z:number) {
    const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  const torso=new THREE.Shape();torso.moveTo(-.88,1.4);torso.lineTo(.88,1.4);torso.lineTo(.68,2.83);torso.lineTo(-.68,2.83);torso.closePath();
  mesh(body,new THREE.ExtrudeGeometry(torso,{depth:.92,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.06,bevelThickness:.06}),red,0,0,-.46);
  const b=new Bricks(body);
  b.box(0,1.2,0,1.68,.25,.98,C.blue);
  b.cylinder(0,2.85,0,.32,.2,C.yellow);
  b.cylinder(0,3.05,0,.64,1.02,C.yellow);
  b.cylinder(0,4.07,0,.3,.19,C.yellow);
  // A little yellow backpack and shoulder straps make the following view readable.
  b.box(0,1.65,-.69,1.1,1.02,.48,C.yellow);
  b.box(0,2.02,-.96,.75,.46,.12,C.orange);
  for(const x of [-.56,.56])b.box(x,1.56,.5,.13,1.13,.07,C.navy);
  b.box(0,2.14,.52,.5,.4,.07,C.white);
  b.finish();
  for(const x of [-.23,.23])mesh(body,new THREE.SphereGeometry(.09,10,8),black,x,3.63,.595).scale.z=.3;
  const smile=mesh(body,new THREE.TorusGeometry(.23,.036,6,16,Math.PI),black,0,3.43,.616);smile.rotation.z=Math.PI;
  mesh(body,new THREE.SphereGeometry(.69,20,10,0,Math.PI*2,0,Math.PI/2),red,0,3.99,0);
  const brim=mesh(body,new THREE.CylinderGeometry(.72,.72,.11,20),red,0,4.01,.25);brim.scale.z=1.3;
  const legs:THREE.Group[]=[],arms:THREE.Group[]=[];
  for(const side of [-1,1]) {
    const leg=new THREE.Group();leg.position.set(side*.44,1.3,0);body.add(leg);legs.push(leg);
    const l=new Bricks(leg);l.box(0,-1.3,.02,.74,1.3,.87,C.blue);l.box(0,-1.3,.3,.74,.4,1.15,C.blue);l.finish();
    const arm=new THREE.Group();arm.position.set(side*.83,2.62,0);arm.rotation.z=side*.16;body.add(arm);arms.push(arm);
    const a=new Bricks(arm);a.box(side*.12,-.9,0,.53,.91,.6,C.red);a.cylinder(side*.14,-1.08,0,.2,.23,C.yellow);a.finish();
    const hand=mesh(arm,new THREE.TorusGeometry(.22,.105,8,12,Math.PI*1.65),yellow,side*.14,-1.23,.07);hand.rotation.z=-Math.PI*.32;
  }
  const ring=mesh(root,new THREE.RingGeometry(.5,.59,40),new THREE.MeshBasicMaterial({color:'#ffd646',side:THREE.DoubleSide,transparent:true,opacity:.8,depthWrite:false}),0,.04,0);
  ring.rotation.x=-Math.PI/2;ring.castShadow=false;
  markAnimated(root,body,...legs,...arms);
  let phase=0;
  return {root,pose(distance:number,running:boolean,delta:number) {
    phase+=distance*(running?2.4:3.5);
    const moving=distance>.0001,amount=moving?(running?.85:.52):0;
    const alpha=1-Math.exp(-18*delta);
    legs.forEach((leg,i)=>{leg.rotation.x=THREE.MathUtils.lerp(leg.rotation.x,Math.sin(phase+i*Math.PI)*amount,alpha);});
    arms.forEach((arm,i)=>{arm.rotation.x=THREE.MathUtils.lerp(arm.rotation.x,-Math.sin(phase+i*Math.PI)*amount*.85,alpha);});
    body.position.y=THREE.MathUtils.lerp(body.position.y,moving?Math.abs(Math.sin(phase))*(running?.075:.03):0,alpha);
    body.rotation.x=THREE.MathUtils.lerp(body.rotation.x,moving&&running?.1:0,alpha);
  }};
}
