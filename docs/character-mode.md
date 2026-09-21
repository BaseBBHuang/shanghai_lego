# LEGO character mode

Choose **乐高小人** or **小人游园** to start at the entrance. The red-shirted,
backpack-wearing minifigure remains where you left it when switching to panorama
and back. The reset button in its card returns it to the entrance.

The player and park visitors use the same 0.36 body scale. The player's cap and
backpack distinguish it from other visitors, alongside a ground ring.

- Desktop: WASD or arrow keys move relative to the camera; hold Shift to run.
  Drag the scene to orbit, scroll to zoom, and press Escape to return to panorama.
- Mobile/tablet: hold the four direction buttons; hold the red run button with
  another finger to accelerate. Drag the scene to orbit and pinch to zoom.
- Release, pointer cancellation, window blur, orientation changes and map opening
  clear movement input. The map pauses movement until closed.

Walking speed is 5.2 model units/second and running speed is 11.5. Diagonals are
normalized. Movement is divided into short collision steps to avoid crossing a
thin obstacle in a single frame. Static scene geometry is indexed in 8-unit cells
before visual batching; large road meshes also index their triangles by cell.
Only nearby cells are queried, including neighbours touched by the body. The
following camera keeps the chosen distance and FOV while walking and running.
When a roof intervenes, it first lowers the viewing angle at the same distance,
with a short movement prediction and delayed, smooth recovery to avoid pumping
at roof edges. Only solid obstructions that block all sampled angles shorten
the camera distance; that fallback retains collision protection. Clear paths
need at most two local camera probes per moving frame. Manual scroll/pinch zoom
and horizontal orbit remain available.

Ground is resolved before body clearance. The figure automatically steps up to
1.2 model units, enough for the carousel podium lip that overlaps two 0.59-unit
risers. Level ground normally needs a single probe; edges and small brick seams
use additional probes under the feet. Sloping brick beams use oriented collision
bounds so their enclosing boxes do not create invisible walls. The raised figure
must still fit below roofs and beside walls, and a drop greater than 1.2 units
does not snap the figure down from a bridge to the base.

Navigation is a lightweight static approximation: ordinary meshes use raycasts,
instanced pieces use their oriented bounds, and animated rides are excluded. It
is not a physics simulation or an attraction boarding system. Rebuild the index
if the park's static layout changes. Named water, planted ground and rail beds
are not player footholds. A higher bridge or coplanar path wins over the surface
below it; ground-level fallback cannot override a real water surface. Use
`mesh.userData.walkable` to explicitly override name-based classification.
Colored pedestrian paving remains walkable. Stair test routes start on the
lowest actual steps, clear of the lake and planted verge.

The player is separate from the static park and is registered as animated before
transform freezing and shadow-cache setup. Its joints inherit the dynamic root,
and the existing incremental shadow pass handles movement and hiding on exit.
No per-frame whole-park raycast or shadow-cache rebake is added.

Validation: `npm test` covers direction/speed, diagonals, frame-rate independence,
release, collision substeps, stairs, sloping beams, brick seams, low ceilings,
spatial cell boundaries, passages, floors and camera obstruction.
`BROWSER_CHANNEL=chrome npm run test:character` tests keyboard and real CDP touch
input, simultaneous movement/run, cancellation, map pause, blur, mode switching,
camera orbit, manual wheel/pinch zoom, constant framing through the gate and
street roofs in both directions (walking/running), and
320px/portrait/landscape/tablet layouts. It also
walks and runs both ways over the lake bridges, north island bridge, lakefront
stairs and carousel stairs against the actual park geometry.
`BROWSER_CHANNEL=chrome npm run test:browser` also compares moving/hidden player
shadows against full-map restoration. Browser tests require the Vite dev server
at localhost:5175 (override with TEST_URL).
