# LEGO character mode

Choose **乐高小人** or **小人游园** to start at the entrance. The red-shirted,
backpack-wearing minifigure remains where you left it when switching to panorama
and back. The reset button in its card returns it to the entrance.

The player uses a 0.38 model scale against 0.36 for nearby entrance visitors.
Including the red cap, it is about 14% taller. The ground ring, animation bob,
collision height and follow-camera framing are adjusted to this size; portrait
screens use a closer camera to keep the character readable.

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
Only nearby cells are queried, including neighbours touched by the body. A following camera shortens
its distance when roofs or walls intervene and eases back out when clear.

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
if the park's static layout changes. Water is currently treated as a model surface.

The player is separate from the static park and is registered as animated before
transform freezing and shadow-cache setup. Its joints inherit the dynamic root,
and the existing incremental shadow pass handles movement and hiding on exit.
No per-frame whole-park raycast or shadow-cache rebake is added.

Validation: `npm test` covers direction/speed, diagonals, frame-rate independence,
release, collision substeps, stairs, sloping beams, brick seams, low ceilings,
spatial cell boundaries, passages, floors and camera obstruction.
`BROWSER_CHANNEL=chrome npm run test:character` tests keyboard and real CDP touch
input, simultaneous movement/run, cancellation, map pause, blur, mode switching,
camera orbit, roof avoidance and 320px/portrait/landscape/tablet layouts. It also
walks and runs both ways over the lake bridges, north island bridge, lakefront
stairs and carousel stairs against the actual park geometry.
`BROWSER_CHANNEL=chrome npm run test:browser` also compares moving/hidden player
shadows against full-map restoration. Browser tests require the Vite dev server
at localhost:5175 (override with TEST_URL).
