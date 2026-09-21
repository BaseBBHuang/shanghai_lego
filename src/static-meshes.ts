import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { compactGeometry } from './geometry-optimization.ts';
import { finishWork } from './loading-work.ts';

type ColoredMaterial = THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;

/** Bake compatible fixed pieces into spatial batches, preserving moving assemblies. */
export function batchStaticMeshes(root: THREE.Object3D, cellSize = 32) {
  return finishWork(prepareStaticMeshes(root, cellSize));
}
export function* prepareStaticMeshes(root: THREE.Object3D, cellSize = 32): Generator<number, void> {
  root.updateMatrixWorld(true);
  type Source = THREE.Mesh<THREE.BufferGeometry, ColoredMaterial>;
  const assemblies = new Map<THREE.Object3D, Map<string, Source[]>>();
  const materialKeys = new Map<ColoredMaterial, string>(), sharedMaterials = new Map<string, ColoredMaterial>();
  const transforms = new Map<Source, THREE.Matrix4>();
  const center = new THREE.Vector3(), size = new THREE.Vector3();
  function* visit(object: THREE.Object3D, assembly = root): Generator<number, void> {
    if (!object.visible) return;
    if (object.userData.animated) assembly = object;
    if (object instanceof THREE.Mesh && !(object instanceof THREE.InstancedMesh) && !object.children.length && !object.userData.animated) {
      const material = object.material;
      if ((material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshBasicMaterial) && !material.transparent && !material.map && !material.alphaMap && !object.customDepthMaterial && !Object.keys(object.geometry.morphAttributes).length && object.geometry.drawRange.start === 0 && object.geometry.drawRange.count === Infinity) {
        if (!materialKeys.has(material)) {
          const {metadata, uuid, name, color, ...settings} = material.toJSON();
          materialKeys.set(material, JSON.stringify(settings));
        }
        const relative = new THREE.Matrix4().copy(assembly.matrixWorld).invert().multiply(object.matrixWorld);
        object.geometry.computeBoundingBox();
        const bounds = object.geometry.boundingBox!.clone().applyMatrix4(relative);
        bounds.getSize(size); bounds.getCenter(center);
        if (Math.max(size.x, size.z) <= cellSize * 1.5) {
          const schema = Object.keys(object.geometry.attributes).map(name => `${name}:${object.geometry.getAttribute(name).itemSize}:${object.geometry.getAttribute(name).normalized}`).sort().join(',');
          const key = `${materialKeys.get(material)}:${schema}:${object.castShadow}:${object.receiveShadow}:${object.renderOrder}:${object.layers.mask}:${Math.floor(center.x/cellSize)}:${Math.floor(center.z/cellSize)}`;
          if (!assemblies.has(assembly)) assemblies.set(assembly, new Map());
          const buckets = assemblies.get(assembly)!;
          if (!buckets.has(key)) buckets.set(key, []);
          buckets.get(key)!.push(object as Source);transforms.set(object as Source, relative);
        }
      }
    }
    yield 0;
    for (const child of object.children) yield* visit(child, assembly);
  }
  yield* visit(root);
  const total = [...assemblies.values()].reduce((sum, buckets) => sum + buckets.size, 0);
  let completed = 0;
  for (const [parent, buckets] of assemblies) {
    for (const sources of buckets.values()) {
      yield completed++ / total;
      if (sources.length < 2) continue;
      const geometries: THREE.BufferGeometry[] = [];
      for (const source of sources) {
        const geometry = source.geometry.index ? source.geometry.clone() : compactGeometry(source.geometry);
        const transform = transforms.get(source)!;
        geometry.applyMatrix4(transform);
        if (transform.determinant() < 0 && geometry.index) {
          const index = geometry.index;
          for (let i = 0; i < index.count; i += 3) {
            const a = index.getX(i); index.setX(i, index.getX(i + 2)); index.setX(i + 2, a);
          }
        }
        const original = geometry.getAttribute('color'), count = geometry.getAttribute('position').count;
        const colors = new Float32Array(count * 3), color = source.material.color;
        for (let i = 0; i < count; i++) {
          colors[i*3] = color.r * (original ? original.getX(i) : 1);
          colors[i*3+1] = color.g * (original ? original.getY(i) : 1);
          colors[i*3+2] = color.b * (original ? original.getZ(i) : 1);
        }
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.clearGroups();
        geometries.push(geometry);
        yield completed / total;
      }
      const geometry = mergeGeometries(geometries)!;
      geometries.forEach(part => part.dispose());
      const first = sources[0], key = materialKeys.get(first.material)!;
      if (!sharedMaterials.has(key)) {
        const material = first.material.clone();material.color.setRGB(1, 1, 1);material.vertexColors = true;
        sharedMaterials.set(key, material);
      }
      const material = sharedMaterials.get(key)!;
      const batch = new THREE.Mesh(geometry, material);
      batch.name = `${parent.name} fixed details`;
      batch.castShadow = first.castShadow; batch.receiveShadow = first.receiveShadow;
      batch.layers.mask = first.layers.mask; batch.renderOrder = first.renderOrder;
      batch.userData.sourceNames = sources.map(source => source.name);
      geometry.computeBoundingBox(); geometry.computeBoundingSphere();
      parent.add(batch);
      sources.forEach(source => source.removeFromParent());
    }

  }
}
