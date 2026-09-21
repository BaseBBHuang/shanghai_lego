import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Bricks, palette as C } from './bricks.ts';
import { getGeometryDetail } from './geometry-detail.ts';

export const VISITOR_SCALE = .36;
export const VISITOR_HEIGHT = 4.32 * VISITOR_SCALE;

/** The entrance visitor, with shared geometry and four articulated limbs. */
export function createVisitorGeometry(seated = false) {
  const full: THREE.BufferGeometry[] = [], reduced: THREE.BufferGeometry[] = [];
  const matrix = new THREE.Matrix4(), color = new THREE.Color();
  function part(draw: (b: Bricks) => void, pivot: THREE.Vector3, swing = 0, leg = false) {
    const root = new THREE.Group(), b = new Bricks(root);
    draw(b); b.finish();
    for (const object of root.children) {
      const mesh = object as THREE.InstancedMesh;
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix); mesh.getColorAt(i, color);
        for (const [source, target] of [[mesh.geometry, full], [getGeometryDetail(mesh)!.reduced, reduced]] as const) {
          const geometry = source.clone().applyMatrix4(matrix);
          if (seated) {
            if (leg) geometry.translate(-pivot.x, -pivot.y, -pivot.z).rotateX(-Math.PI / 2).translate(pivot.x, pivot.y, pivot.z);
            geometry.translate(0, -.75, 0);
          }
          const count = geometry.getAttribute('position').count;
          const colors = new Float32Array(count * 3), pivots = new Float32Array(count * 4), shirts = new Float32Array(count);
          for (let j = 0; j < count; j++) {
            color.toArray(colors, j * 3);
            pivots.set([pivot.x, pivot.y, pivot.z, seated ? 0 : swing], j * 4);
            shirts[j] = color.r === 1 && color.g === 1 && color.b === 1 ? 1 : 0;
          }
          geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
          geometry.setAttribute('visitorPivot', new THREE.BufferAttribute(pivots, 4));
          geometry.setAttribute('visitorShirt', new THREE.BufferAttribute(shirts, 1));
          target.push(geometry);
        }
      }
      mesh.dispose();
    }
  }
  part(b => {
    b.box(0, 1.4, 0, 1.65, 1.45, 1, '#ffffff');
    b.cylinder(0, 2.85, 0, .35, .2, C.yellow);
    b.cylinder(0, 3.05, 0, .65, 1.05, C.yellow);
    b.cylinder(0, 4.1, 0, .32, .22, C.yellow);
    for (const x of [-.23, .23]) b.box(x, 3.63, .606, .13, .18, .08, C.black);
    b.box(0, 3.3, .637, .32, .08, .07, C.black);
  }, new THREE.Vector3());
  for (const side of [-1, 1]) {
    part(b => {
      b.box(side * .43, 0, .15, .72, 1.4, 1.05, C.blue);
      b.box(side * .43, 0, .48, .72, .42, .9, C.blue);
    }, new THREE.Vector3(side * .43, 1.4, 0), side, true);
    part(b => {
      b.beam(new THREE.Vector3(side * .9, 2.6, 0), new THREE.Vector3(side * 1.25, 1.65, .18), .6, .6, '#ffffff');
      b.cylinder(side * 1.25, 1.28, .18, .31, .42, C.yellow);
    }, new THREE.Vector3(side * .9, 2.6, 0), -side * .8);
  }
  const geometry = mergeGeometries(full)!, detail = mergeGeometries(reduced)!;
  [...full, ...reduced].forEach(g => g.dispose());
  return { geometry, detail };
}

const declarations = `
attribute vec4 visitorPivot;
attribute float visitorShirt;
attribute vec4 visitorPath;
attribute float visitorDistance;
uniform float visitorTime;
uniform sampler2D visitorHeights;
vec4 visitorMotion() {
  if (visitorPath.y < 1.) return vec4(0.);
  float duration = visitorPath.z + 1.4;
  float t = mod(visitorTime + visitorPath.w, duration * 2.);
  float back = step(duration, t), local = mod(t, duration);
  float progress = min(1., local / visitorPath.z);
  float eased = (1. - cos(progress * 3.14159265359)) * .5;
  float u = mix(eased, 1. - eased, back);
  float turn = smoothstep(.15, .85, (local - visitorPath.z) / 1.4);
  float strength = smoothstep(0., .4, sin(progress * 3.14159265359));
  float swing = sin(u * visitorDistance * 9. + visitorPath.w) * .46 * strength;
  float p = u * visitorPath.y, index = min(visitorPath.y - 1., floor(p));
  float y0 = texelFetch(visitorHeights, ivec2(int(index), int(visitorPath.x)), 0).r;
  float y1 = texelFetch(visitorHeights, ivec2(int(index) + 1, int(visitorPath.x)), 0).r;
  float lift = max(0., .93 * sin(abs(swing)) - 1.4 * (1. - cos(abs(swing))));
  return vec4(swing, mix(y0, y1, p - index) + lift, u * visitorDistance / ${VISITOR_SCALE}, (back + turn) * 3.14159265359);
}
mat3 visitorLimbRotation(float swing) {
  float a = swing * visitorPivot.w;
  float s = sin(a), c = cos(a);
  return mat3(1., 0., 0., 0., c, s, 0., -s, c);
}
mat3 visitorTurnRotation(float a) {
  float s = sin(a), c = cos(a);
  return mat3(c, 0., -s, 0., 1., 0., s, 0., c);
}
`;

/** Identical vertex deformation in the visible and shadow passes. */
export function createVisitorMaterials(heights: THREE.DataTexture) {
  const time = {value: 0};
  const material = new THREE.MeshPhysicalMaterial({color: '#ffffff', vertexColors: true,
    roughness: .28, clearcoat: .32, clearcoatRoughness: .23, envMapIntensity: .6});
  const depth = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking});
  for (const m of [material, depth]) {
    m.customProgramCacheKey = () => 'articulated-park-visitors-v2';
    m.onBeforeCompile = shader => {
      shader.uniforms.visitorTime = time;
      shader.uniforms.visitorHeights = {value: heights};
      shader.vertexShader = declarations + shader.vertexShader
        .replace('void main() {', 'void main() {\nvec4 motion = visitorMotion();\nmat3 limb = visitorLimbRotation(motion.x);\nmat3 turn = visitorTurnRotation(motion.w);')
        .replace('#include <begin_vertex>', 'vec3 transformed = turn * (limb * (position - visitorPivot.xyz) + visitorPivot.xyz) + vec3(0., motion.y, motion.z);')
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = turn * limb * objectNormal;');
      if (m === material) shader.vertexShader = shader.vertexShader.replace('#include <color_vertex>', `
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz = color * mix(vec3(1.), instanceColor, visitorShirt);
        #endif
      `);
    };
  }
  return {material, depth, time};
}
