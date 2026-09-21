import * as THREE from 'three';

/** Index identical vertices without moving points or changing normals/UV seams. */
export function compactGeometry(source: THREE.BufferGeometry) {
  const names = Object.keys(source.attributes);
  const attributes = names.map(name => source.getAttribute(name));
  const values = names.map(() => [] as number[]);
  const vertices = new Map<string, number>(), indices: number[] = [];
  const count = source.index?.count ?? source.getAttribute('position').count;
  const offsets = new Map<number, number>();
  const boundaries = new Set(source.groups.flatMap(group => [group.start, group.start + group.count]));
  const components = new Float64Array(attributes.reduce((sum, attribute) => sum + attribute.itemSize, 0));
  const triangle = [0, 0, 0];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const position = source.getAttribute('position');
  const vertexAt = (i: number) => source.index ? source.index.getX(i) : i;
  for (let i = 0; i < count; i += 3) {
    if (boundaries.has(i)) offsets.set(i, indices.length);
    triangle[0] = vertexAt(i); triangle[1] = vertexAt(i + 1); triangle[2] = vertexAt(i + 2);
    a.fromBufferAttribute(position, triangle[0]); b.fromBufferAttribute(position, triangle[1]); c.fromBufferAttribute(position, triangle[2]);
    // Zero-area cap triangles have no pixels, but otherwise run vertex shaders.
    if (b.sub(a).cross(c.sub(a)).lengthSq() === 0) continue;
    for (const vertex of triangle) {
      // Reuse one scratch buffer. The former nested arrays/map/flat allocated
      // per vertex and caused long garbage-collection pauses on mobile startup.
      let key = '', cursor = 0;
      for (const attribute of attributes) for (let j = 0; j < attribute.itemSize; j++) {
        const value = attribute.getComponent(vertex, j);
        components[cursor++] = value; key += `${value},`;
      }
      let index = vertices.get(key);
      if (index === undefined) {
        index = vertices.size; vertices.set(key, index);
        cursor = 0;
        attributes.forEach((attribute, j) => {
          for (let k = 0; k < attribute.itemSize; k++) values[j].push(components[cursor++]);
        });
      }
      indices.push(index);
    }
  }
  offsets.set(count, indices.length);
  const result = new THREE.BufferGeometry();
  names.forEach((name, i) => result.setAttribute(name, new THREE.Float32BufferAttribute(values[i], attributes[i].itemSize)));
  result.setIndex(indices);
  for (const group of source.groups) {
    const start = offsets.get(group.start)!, end = offsets.get(group.start + group.count)!;
    result.addGroup(start, end - start, group.materialIndex);
  }
  return result;
}
