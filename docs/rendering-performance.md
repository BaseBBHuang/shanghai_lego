# Rendering performance

The UI, camera framing, building placement, materials, pixel ratio cap (2),
antialiasing, 4096px PCF shadows and animation timing are retained.

## Rendering changes

- The camera near plane follows the empty space in front of the padded park
  bounds. This improves depth precision in bird's-eye views, preventing thin
  road, lawn and roof surfaces from fighting for the same depth value. It keeps
  a 50% safety margin and returns to the original 0.15 near plane inside the park.
- Fixed pieces with compatible materials are batched across buildings in spatial cells, baking
  their nested transforms, mirrored winding and linear colors. Compatible fixed
  batches share materials across cells. Repeated brick shapes share one material
  with instance colors across buildings. Moving assemblies remain independent.
- Large static instance sets use 32-unit cells for partial camera visibility.
  When their complete bounds enter the frustum, they use a single original batch.
  Exactly one representation is active, with every original instance retained.
- Identical vertices are indexed without changing positions, normals or UVs;
  only zero-area triangles are removed. Small distant curved parts may use fewer
  subdivisions when their conservative projected positional error is below 0.07
  physical pixel. Depth uses the nearest transformed bounding-box corner, so
  wide flat sets are not kept in full detail by an oversized sphere. Full detail
  returns above 0.1 pixel. This hysteresis prevents
  repeated switching during small camera movements. Shadow baking uses full detail.
- Static local transforms are computed once. Animated objects and descendants
  continue to update normally. The scene world matrices update once per frame.
- Fixed sun shadows are cached in a packed depth texture. Each native shadow pass
  restores cached color and depth only over previous/current moving-caster
  footprints, then draws moving casters with the normal Three.js depth test.
  The full map is rebuilt after invalidation or WebGL recovery. Only the cached
  sun target's clear is intercepted; other target clears remain native.
- Background tabs and open map dialogs stop rendering. WebGL context restoration rebuilds environment
  lighting and cached shadows.

## Extending the scene

Call `markAnimated(object)` before scene preparation for any object whose local
transform, visibility or instance matrices will change. Mark a moving assembly
once for its descendants; also mark descendants whose own local transforms
change, such as a horse moving within a rotating platform. Transparent objects
and custom/deforming surfaces are excluded from static mesh batching.

Call `shadowCache.invalidate()` after changing static geometry or the sun.
Static transforms need an explicit `updateMatrix()` after modification. If the
park layout changes, rebuild spatial batches and camera bounds as well.

The cache assumes the current single fixed directional light and PCF shadow
format. It adds one RGBA8 texture, approximately 64 MiB at 4096×4096. Whole/cell
representations share CPU matrix/color storage through typed-array views; their
GPU uploads remain separate. Geometry and materials remain shared. Neither technique depends on a WebGL extension.

## Validation

`npm test` uses Node's built-in test runner with TypeScript stripping (Node 22.6+
or 24). Rendering tests cover transforms/colors, complete culling bounds, switching
without lost/duplicated instances, moving assemblies, exact geometry indexing,
depth precision, detail hysteresis and movement within frozen hierarchies.
`npm run build` checks TypeScript and builds the production bundle.

With Vite running at localhost:5175, run `BROWSER_CHANNEL=chrome npm run test:browser`
using installed Chrome, or install Playwright Chromium and omit BROWSER_CHANNEL.
TEST_URL can point to another Vite server. Diagnostics are injected by the test
and are absent from the application bundle. Browser checks cover:

- Incremental shadow restoration against full-map restoration in entrance,
  overview, coast, kingdom and Monkie Kid, including backward animation jumps.
- Distant geometry against full-detail rendering in those five views.
- An audit of changing transforms/instance buffers, real CDP touch drag/pinch,
  reset, orientation, cache invalidation and explicit WebGL loss/restoration.

An additional comparison checked all 53 landmark views against the previous
implementation with its camera near plane corrected to isolate batching/detail
changes. Maximum mean RGB difference was 0.084 on a 0–255 scale; at most 0.201%
of pixels had a channel difference greater than 16. Differences were concentrated
at rasterized edges and overlapping surfaces. Entrance and overview were also
visually inspected at mobile and desktop sizes. This is not pixel identity.

## Measurements

Chrome on Apple M2, 430×932 CSS pixels, DPR 2, same camera motion and animation
times, 15 warmup frames and 50 measured frames. CPU includes scene/control updates
and render submission; GPU time uses EXT_disjoint_timer_query_webgl2. Draw counts
include shadows. The baseline is the previous optimization, before this revision.

| View | CPU median, before → after | GPU median, before → after | Frame interval, before → after | Draw calls, before → after |
| --- | ---: | ---: | ---: | ---: |
| Entrance | 28.0 → 6.8 ms | 19.83 → 11.11 ms | 28.1 → 16.7 ms | 2,968 → 1,359 |
| Overview | 40.7 → 6.0 ms | 28.68 → 12.71 ms | 40.9 → 16.6 ms | 5,672 → 1,474 |
| Station square | 5.0 → 3.3 ms | 11.57 → 9.24 ms | 16.6 → 16.7 ms | 1,036 → 521 |
| Monkie Kid | 12.4 → 4.4 ms | 14.29 → 9.91 ms | 17.0 → 16.6 ms | 1,916 → 771 |

Submitted triangles fell from 9.81M to 7.09M at the entrance and from 22.10M to
13.73M in overview. These are warm desktop measurements with a mobile viewport,
not physical phone FPS, first-load timings or a guarantee of 60 FPS on every device.

See [the latest optimization measurements](optimization-2026-09.md) for the
September 21 follow-up, including startup work splitting and network changes.
