# Loading the park

The loading screen lives in `index.html` with its own small stylesheet, so it can
paint before Three.js or the park module downloads. The bootstrap dynamically
imports the application and keeps its controls inert until the first scene frame
has rendered, including the initial static shadow bake.

Progress follows initialization milestones: renderer setup, construction of each
park district, walking surfaces, render batching, shader compilation and the first
frame. Park construction yields between districts so progress updates can paint.
The percentages represent these weighted stages, not downloaded bytes. There is
no timer that pretends to load or a minimum waiting time.

The illustration uses CSS transforms and needs no additional images, fonts or
WebGL context. It adapts to portrait and landscape screens, respects reduced
motion, fades out when ready and is removed from the DOM afterward. Initialization
or download failures keep the model covered and expose a reload button.

Run `BROWSER_CHANNEL=chrome npm run test:loading` against the dev server to verify
the early loading screen, progress under a delayed download, first-frame gating,
responsive layouts, reduced motion and recovery after a failed module request.
`npm run test:character` covers the existing controls after initialization.
