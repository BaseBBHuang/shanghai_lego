type Point = { x: number; z: number };
type Node = { point: Point; axis: 'x' | 'z'; left?: Node; right?: Node };

/** Exact nearest sampled point, without scanning an entire road for every brick. */
export function indexPoints(points: readonly Point[]) {
  function build(list: Point[], depth = 0): Node | undefined {
    if (!list.length) return;
    const axis = depth % 2 ? 'z' : 'x', middle = Math.floor(list.length / 2);
    list.sort((a, b) => a[axis] - b[axis]);
    return { point: list[middle], axis, left: build(list.slice(0, middle), depth + 1), right: build(list.slice(middle + 1), depth + 1) };
  }
  const root = build(points.map(p => ({x: p.x, z: p.z})));
  return { distance(x: number, z: number) {
    let best = Infinity;
    function visit(node?: Node) {
      if (!node) return;
      const dx = x - node.point.x, dz = z - node.point.z;
      best = Math.min(best, dx * dx + dz * dz);
      const delta = node.axis === 'x' ? dx : dz;
      visit(delta < 0 ? node.left : node.right);
      if (delta * delta < best) visit(delta < 0 ? node.right : node.left);
    }
    visit(root); return Math.sqrt(best);
  }};
}
