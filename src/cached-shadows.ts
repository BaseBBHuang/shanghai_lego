import * as THREE from 'three';

/**
 * Cache the sun's static depth once, then seed both color and depth before each
 * native shadow pass. Moving objects use Three's normal shadow materials and
 * depth test, so occlusion, PCF filtering and the 4096px shadow map stay intact.
 */
export function cacheStaticShadows(renderer: THREE.WebGLRenderer, scene: THREE.Scene, sun: THREE.DirectionalLight, beforeBake = () => {}) {
  const stationary: THREE.Object3D[] = [], animated: THREE.Object3D[] = [];
  function visit(object: THREE.Object3D, moving = false) {
    moving ||= object.userData.animated === true;
    if (object.castShadow && (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points)) {
      (moving ? animated : stationary).push(object);
    }
    for (const child of object.children) visit(child, moving);
  }
  visit(scene);

  let cache: THREE.FramebufferTexture | null = null;
  let valid = false;
  type Rect = {x: number; y: number; right: number; top: number};
  const area = (r: Rect) => (r.right - r.x) * (r.top - r.y);
  let previousRects: Rect[] = [];
  const assemblies = new Map<THREE.Object3D, THREE.Object3D[]>();
  for (const object of animated) {
    let assembly = object;
    for (let parent = object.parent; parent; parent = parent.parent) if (parent.userData.animated) assembly = parent;
    if (!assemblies.has(assembly)) assemblies.set(assembly, []);
    assemblies.get(assembly)!.push(object);
  }
  const box = new THREE.Box3(), part = new THREE.Box3(), corner = new THREE.Vector3();
  function dirtyRects() {
    const current: Rect[] = [], {width, height} = sun.shadow.map!;
    for (const objects of assemblies.values()) {
      box.makeEmpty();
      for (const object of objects) {
        let visible = object.visible;
        for (let parent = object.parent; visible && parent; parent = parent.parent) visible = parent.visible;
        if (!visible) continue;
        if (object instanceof THREE.InstancedMesh) {
          if (!object.boundingBox) object.computeBoundingBox();
          part.copy(object.boundingBox!);
        } else {
          const geometry = (object as THREE.Mesh).geometry;
          if (!geometry.boundingBox) geometry.computeBoundingBox();
          part.copy(geometry.boundingBox!);
        }
        box.union(part.applyMatrix4(object.matrixWorld));
      }
      if (box.isEmpty()) continue;
      let x = Infinity, y = Infinity, right = -Infinity, top = -Infinity;
      for (const px of [box.min.x, box.max.x]) for (const py of [box.min.y, box.max.y]) for (const pz of [box.min.z, box.max.z]) {
        corner.set(px, py, pz).applyMatrix4(sun.shadow.matrix);
        x = Math.min(x, corner.x * width); right = Math.max(right, corner.x * width);
        y = Math.min(y, corner.y * height); top = Math.max(top, corner.y * height);
      }
      const rect = {x: Math.max(0, Math.floor(x) - 2), y: Math.max(0, Math.floor(y) - 2),
        right: Math.min(width, Math.ceil(right) + 2), top: Math.min(height, Math.ceil(top) + 2)};
      if (rect.right > rect.x && rect.top > rect.y) current.push(rect);
    }
    const pending = [...previousRects, ...current];
    previousRects = current;
    // Overlapping old/new footprints must restore once, before any caster draws.
    const merged: Rect[] = [];
    for (let rect of pending) {
      let index = 0;
      while (index < merged.length) {
        const other = merged[index];
        const union = {x: Math.min(rect.x, other.x), y: Math.min(rect.y, other.y), right: Math.max(rect.right, other.right), top: Math.max(rect.top, other.top)};
        // A chain of nearby pedestrians must not expand a tiny overlap into a
        // park-wide rectangle. Overlapping restores are safe before casters draw.
        if (rect.x <= other.right && rect.right >= other.x && rect.y <= other.top && rect.top >= other.y && area(union) <= (area(rect) + area(other)) * 1.05) {
          rect = union;
          merged.splice(index, 1); index = 0;
        } else index++;
      }
      merged.push(rect);
    }
    return merged;
  }
  // Three clears a native shadow target unconditionally. Preserve that one
  // target after baking; the callback below replaces every changed color/depth
  // texel. All screen, environment and other-target clears remain native.
  const originalClear = renderer.clear;
  const clear: THREE.WebGLRenderer['clear'] = function (...args) {
    if (valid && renderer.getRenderTarget() === sun.shadow.map) return;
    originalClear.apply(renderer, args);
  };
  renderer.clear = clear;
  const restoreGeometry = new THREE.BufferGeometry();
  restoreGeometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const restoreMaterial = new THREE.ShaderMaterial({
    uniforms: { staticDepth: { value: null } },
    vertexShader: `varying vec2 vUv;
      void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `uniform sampler2D staticDepth;
      varying vec2 vUv;
      #include <packing>
      void main() {
        vec4 packedDepth = texture2D(staticDepth, vUv);
        gl_FragColor = packedDepth;
        gl_FragDepth = unpackRGBAToDepth(packedDepth);
      }`,
    depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth,
    blending: THREE.NoBlending, toneMapped: false,
  });
  const restoreQuad = new THREE.Mesh(restoreGeometry, restoreMaterial);
  const restoreScene = new THREE.Scene();
  const restoreCamera = new THREE.Camera();
  restoreQuad.frustumCulled = false;
  restoreScene.add(restoreQuad);
  // A zero-vertex caster runs the documented shadow callback immediately after
  // Three clears the map. It contributes nothing to the visible scene.
  const triggerGeometry = new THREE.BufferGeometry();
  triggerGeometry.setAttribute('position', new THREE.Float32BufferAttribute([], 3));
  triggerGeometry.setDrawRange(0, 0);
  const triggerMaterial = new THREE.MeshBasicMaterial();
  const trigger = new THREE.Mesh(triggerGeometry, triggerMaterial);
  trigger.name = 'Restore cached static shadow depth';
  trigger.frustumCulled = false;
  trigger.castShadow = true;
  trigger.matrixAutoUpdate = false;
  trigger.onBeforeShadow = (_renderer, _object, _camera, shadowCamera) => {
    if (valid && shadowCamera === sun.shadow.camera) {
      const autoClear = renderer.autoClear, autoReset = renderer.info.autoReset;
      renderer.autoClear = false; renderer.info.autoReset = false;
      const map = sun.shadow.map!;
      try {
        const rects = dirtyRects();
        map.scissorTest = true;
        for (const rect of rects) {
          map.scissor.set(rect.x, rect.y, rect.right - rect.x, rect.top - rect.y);
          renderer.setRenderTarget(map);
          renderer.render(restoreScene, restoreCamera);
        }
      } finally {
        map.scissorTest = false;
        renderer.setRenderTarget(map);
        renderer.autoClear = autoClear; renderer.info.autoReset = autoReset;
      }
    }
  };

  const invalidate = () => { valid = false; previousRects = []; };
  renderer.domElement.addEventListener('webglcontextrestored', invalidate);
  return {
    invalidate,
    update(camera: THREE.Camera) {
      if (valid || renderer.getContext().isContextLost()) return;
      beforeBake();
      trigger.removeFromParent();
      for (const object of stationary) object.castShadow = true;
      for (const object of animated) object.castShadow = false;
      scene.updateMatrixWorld(); camera.updateMatrixWorld();
      sun.shadow.needsUpdate = true;
      renderer.shadowMap.needsUpdate = true;
      const previousTarget = renderer.getRenderTarget();
      // Let the renderer initialise its render state and native shadow materials.
      // This extra full pass happens only on first render or cache invalidation.
      renderer.render(scene, camera);
      const map = sun.shadow.map!;
      cache?.dispose();
      cache = new THREE.FramebufferTexture(map.width, map.height);
      cache.name = 'Static park shadow depth';
      renderer.setRenderTarget(map);
      renderer.copyFramebufferToTexture(cache);
      renderer.setRenderTarget(previousTarget);
      restoreMaterial.uniforms.staticDepth.value = cache;
      for (const object of stationary) object.castShadow = false;
      for (const object of animated) object.castShadow = true;
      scene.add(trigger);
      scene.children.splice(scene.children.indexOf(trigger), 1);
      scene.children.unshift(trigger);
      valid = true;
    },
    dispose() {
      if (renderer.clear === clear) renderer.clear = originalClear;
      renderer.domElement.removeEventListener('webglcontextrestored', invalidate);
      trigger.removeFromParent();
      for (const object of stationary) object.castShadow = true;
      cache?.dispose(); restoreGeometry.dispose(); restoreMaterial.dispose();
      triggerGeometry.dispose(); triggerMaterial.dispose();
    },
  };
}
