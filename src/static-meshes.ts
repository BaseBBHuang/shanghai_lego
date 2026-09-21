import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { compactGeometry } from './geometry-optimization.ts';
import { finishWork } from './loading-work.ts';

type ColoredMaterial = THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;

/** Bake fixed sibling pieces into small spatial batches; keep all surface detail. */
export function batchStaticMeshes(root: THREE.Object3D, cellSize = 32) {
  return finishWork(prepareStaticMeshes(root, cellSize));
}
export function* prepareStaticMeshes(root: THREE.Object3D, cellSize = 32): Generator<number, void> {
  const parents: THREE.Object3D[] = [];
  root.traverse(object => { if (object.children.length) parents.push(object); });
  const materialKeys = new Map<ColoredMaterial, string>();
  const center = new THREE.Vector3(), size = new THREE.Vector3();
  let completed = 0;
  for (const parent of parents) {
    const buckets = new Map<string, THREE.Mesh<THREE.BufferGeometry, ColoredMaterial>[]>();
    for (const object of parent.children) {
      if (!(object instanceof THREE.Mesh) || object instanceof THREE.InstancedMesh || object.children.length || object.userData.animated || !object.visible) continue;
      const material = object.material;
      if (!(material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshBasicMaterial) || material.transparent || material.map || material.alphaMap) continue;
      // Custom/deforming surfaces and partial draw ranges retain their own mesh.
      if (object.customDepthMaterial || Object.keys(object.geometry.morphAttributes).length || object.geometry.drawRange.start !== 0 || object.geometry.drawRange.count !== Infinity) continue;
      if (!materialKeys.has(material)) {
        const {metadata, uuid, name, color, ...settings} = material.toJSON();
        materialKeys.set(material, JSON.stringify(settings));
      }
      object.updateMatrix(); object.geometry.computeBoundingBox();
      const bounds = object.geometry.boundingBox!.clone().applyMatrix4(object.matrix);
      bounds.getSize(size); bounds.getCenter(center);
      if (Math.max(size.x, size.z) > cellSize * 1.5) continue;
      const schema = Object.keys(object.geometry.attributes).map(name => `${name}:${object.geometry.getAttribute(name).itemSize}`).sort().join(',');
      const key = `${materialKeys.get(material)}:${schema}:${object.castShadow}:${object.receiveShadow}:${object.renderOrder}:${object.layers.mask}:${Math.floor(center.x/cellSize)}:${Math.floor(center.z/cellSize)}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key)!.push(object as THREE.Mesh<THREE.BufferGeometry, ColoredMaterial>);
    }
    for (const sources of buckets.values()) {
      if (sources.length < 2) continue;
      const geometries: THREE.BufferGeometry[] = [];
      for (const source of sources) {
        const geometry = source.geometry.index ? source.geometry.clone() : compactGeometry(source.geometry);
        geometry.applyMatrix4(source.matrix);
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
        yield completed / parents.length;
      }
      const geometry = mergeGeometries(geometries)!;
      geometries.forEach(part => part.dispose());
      const first = sources[0], material = first.material.clone();
      material.color.setRGB(1, 1, 1); material.vertexColors = true;
      const batch = new THREE.Mesh(geometry, material);
      batch.name = `${parent.name} fixed details`;
      batch.castShadow = first.castShadow; batch.receiveShadow = first.receiveShadow;
      batch.layers.mask = first.layers.mask; batch.renderOrder = first.renderOrder;
      batch.userData.sourceNames = sources.map(source => source.name);
      geometry.computeBoundingBox(); geometry.computeBoundingSphere();
      parent.add(batch);
      sources.forEach(source => source.removeFromParent());
    }
    yield ++completed / parents.length;
  }
}
