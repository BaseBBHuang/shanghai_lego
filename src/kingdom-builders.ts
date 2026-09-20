import { createParkTrees } from './park-trees';
import * as THREE from 'three';
import { Bricks } from './bricks';
import { polygonShapes } from './river-surface';
export type Point=readonly [number,number];
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const K={stone:'#b8b393',light:'#d5d0ae',shade:'#8e917c',cream:'#faf0d4',blue:'#1381bc',navy:'#17628c',red:'#c92e28',gold:'#e7c43c',brown:'#775131',wood:'#aa804b',green:'#398343',grass:'#86b958',black:'#383a32',water:'#38b5d7'};

/** Shared, instanced LEGO details for the castle and its surrounding street. */
export function kingdomAssembly(name:string){
  const root=new THREE.Group();root.name=name;const b=new Bricks(root),materials=new Map<string,THREE.MeshStandardMaterial>();
  function mesh(name:string,g:THREE.BufferGeometry,color:string,parent:THREE.Object3D=root){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.48,side:THREE.DoubleSide}));
    const m=new THREE.Mesh(g,materials.get(color)!);m.name=name;m.castShadow=m.receiveShadow=true;parent.add(m);return m;
  }
  function slab(name:string,outline:readonly Point[],y:number,h:number,color:string){
    const g=new THREE.ExtrudeGeometry(polygonShapes([[outline.map(([x,z])=>[x,z])]]),{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=mesh(name,g,color);m.position.y=y;return m;
  }
  function roof(p:Bricks,w:number,d:number,y:number,rise:number,color:string){
    const rows=Math.ceil(d/.8),cols=Math.ceil(w/2);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const z=-d/2+(r+.5)*d/rows,h=y+rise*(1-Math.abs(z)/(d/2));p.box(-w/2+(c+.5)*w/cols,h,z,w/cols-.03,.35+rise*2/rows,d/rows+.04,color);
      if(r%4===0&&c%3===0)p.at(-w/2+(c+.5)*w/cols,h+.35+rise*2/rows,z,0,.25).stud(0,0,0,color);
    }
    p.box(0,y+rise,0,w+.25,.25,.45,color);
    for(const side of [-1,1])for(let i=0;i<Math.ceil(rise/.45);i++)p.box(side*(w/2-.75),y+i*.45,0,.3,.45,Math.max(.1,d*(1-(i+.8)*.45/rise)),K.cream);
  }
  function cone(x:number,y:number,z:number,r:number,h:number,color=K.blue){
    for(let i=0;i<14;i++)b.cylinder(x,y+i*h/14,z,r*(1-i/14),h/14+.04,color);
    b.cylinder(x,y+h,z,.12,.4,K.gold);
  }
  function flag(p:Bricks,x:number,y:number,z:number,color=K.red){
    p.cylinder(x,y,z,.07,3.5,K.brown);
    for(let i=0;i<6;i++)p.box(x+.22+i*.36,y+2.3+Math.sin(i*.9)*.12,z+Math.sin(i)*.15,.4,.72,.13,color);
  }
  function arch(name:string,x:number,y:number,z:number,w:number,h:number,yaw=0,color='#484e45'){
    const shape=new THREE.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(w/2,h-w/2);shape.absarc(0,h-w/2,w/2,0,Math.PI,false);shape.closePath();
    const m=mesh(name,new THREE.ShapeGeometry(shape,10),color);m.position.set(x,y,z);m.rotation.y=yaw;return m;
  }
  function tower(x:number,z:number,r:number,h:number,pointed=true){
    b.cylinder(x,.32,z,r,h,K.stone);b.cylinder(x,h+.32,z,r+.42,.65,K.light);
    for(let row=0;row<Math.floor(h/.9);row++)for(let j=0;j<12;j++){
      const a=(j+(row%2)*.5)*Math.PI/6,p=b.at(x,.32+row*.9,z,a);
      if((j+row*3)%5===0)p.box(0,0,r-.04,.7,.48,.1,K.shade);
      if(row%4===0)p.box(0,.7,r,.96,.045,.06,K.light);
    }
    for(let i=0;i<10;i++){const a=i*Math.PI/5,p=b.at(x,h+.92,z,a);p.box(0,0,r-.05,.85,1.12,.7,K.light);p.at(0,1.12,r-.05,0,.36).stud(0,0,0,K.light);}
    for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(const yy of [h*.28,h*.58])arch('Castle tower arrow slit',x+Math.sin(a)*(r+.02),yy,z+Math.cos(a)*(r+.02),.42,1.7,a);
    if(pointed){b.cylinder(x,h+.97,z,r*.66,1.7,K.stone);cone(x,h+2.67,z,r*.83,r*2.55);flag(b,x,h+2.67+r*2.55,z);}
  }
  function wall(x:number,z:number,w:number,d:number,h:number){
    b.box(x,.32,z,w,h,d,K.stone);b.box(x,h+.32,z,w+.35,.36,d+.35,K.light);
    for(const side of [-1,1])for(let row=0;row<Math.floor(h/.75);row++)for(let col=0;col<Math.floor(w/1.5);col++){
      if((col*3+row)%7===0)b.box(x-w/2+(col+.5)*1.5+(row%2)*.2,.45+row*.75,z+side*(d/2+.02),1.1,.46,.07,K.shade);
    }
    for(let px=x-w/2+.7;px<x+w/2;px+=1.55)b.box(px,h+.68,z,1,1,d+.3,K.light);
  }
  function house(name:string,x:number,z:number,w:number,d:number,h:number,color:string,yaw=0){
    const p=b.at(x,.32,z,yaw);p.box(0,0,0,w,h,d,K.cream);p.box(0,0,0,w+.6,.2,d+.6,K.light);
    for(const side of [-1,1]){
      for(let xx=-w/2+.25;xx<w/2;xx+=3.2){p.box(xx,0,side*(d/2+.04),.2,h,.13,K.brown);p.box(xx+1.5,1.4,side*(d/2+.08),1.3,1.7,.12,'#799991');}
      p.box(0,h*.55,side*(d/2+.1),w,.18,.12,K.brown);
    }
    roof(p,w+1.4,d+1.2,h+.1,Math.min(4,d*.37),color);return p;
  }
  function sign(text:string,x:number,y:number,z:number,w:number,h:number,yaw=0,color=K.navy){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192;const ctx=canvas.getContext('2d')!;ctx.fillStyle=color;ctx.fillRect(0,0,1024,192);ctx.strokeStyle=K.gold;ctx.lineWidth=9;ctx.strokeRect(6,6,1012,180);ctx.fillStyle=K.cream;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 105px "PingFang SC",sans-serif';ctx.fillText(text,512,100,980);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=yaw;m.name=`Kingdom sign ${text}`;root.add(m);
  }
  const trees=createParkTrees(root,b);
  const tree=(x:number,z:number,s=1,pine=false)=>trees.tree(x,z,s,pine,.32);
  function person(p:Bricks,x:number,y:number,z:number,color=K.red){
    const a=p.at(x,y,z,0,.4);for(const dx of [-.29,.29])a.box(dx,0,0,.46,.8,.55,K.navy);a.box(0,.8,0,1.1,1.1,.65,color);a.cylinder(0,1.9,0,.43,.65,'#f1cf39');a.cylinder(0,2.55,0,.23,.16,'#f1cf39');for(const dx of [-.7,.7])a.box(dx,.8,0,.26,.85,.4,color);
  }
  function bench(x:number,z:number,yaw=0){const p=b.at(x,.32,z,yaw);for(const dx of [-.95,.95])p.box(dx,0,0,.16,.7,.65,K.brown);p.box(0,.65,0,2.6,.14,.9,K.blue);for(let i=0;i<6;i++)p.box(-1.1+i*.44,.8,0,.19,.04,.9,K.cream);}
  function lamp(x:number,z:number){b.cylinder(x,.32,z,.06,4.9,K.cream);b.cylinder(x,5.2,z,.3,.3,'#fff5bc');}
  return {root,b,mesh,slab,roof,cone,flag,arch,tower,wall,house,sign,tree,finishTrees:trees.finish,person,bench,lamp};
}
export type KingdomAssembly=ReturnType<typeof kingdomAssembly>;
