/** The synchronous entry points remain useful for small fixtures and tooling. */
export function finishWork<T>(work: Generator<number, T>): T {
  let next = work.next();
  while (!next.done) next = work.next();
  return next.value;
}

/** Nest a district's real construction progress inside its parent's section. */
export function* buildSection<T>(work: Generator<number, T>, start: number, end: number): Generator<number, T> {
  for (;;) {
    const next = work.next();
    if (next.done) return next.value;
    yield start + next.value * (end - start);
  }
}

/** Bound CPU bursts; progress is tied to completed work, never to a timer. */
export async function runLoadingWork<T>(work: Generator<number, T>, report: (fraction: number) => Promise<void>) {
  let deadline = performance.now() + 8, lastReport = -Infinity, progress = 0;
  for (;;) {
    const next = work.next();
    if (next.done) { await report(1); return next.value; }
    progress = Math.max(progress, next.value);
    if (performance.now() >= deadline) {
      // Painting the loader on every 8ms slice adds a full frame of waiting.
      // Refresh progress at 20Hz while yielding between all work slices.
      if (performance.now() - lastReport >= 50) {
        await report(progress);
        lastReport = performance.now();
      }
      // Also yield when the caller only records progress without painting it.
      const scheduler = (globalThis as typeof globalThis & { scheduler?: { yield(): Promise<void> } }).scheduler;
      if (scheduler?.yield) await scheduler.yield();
      else await new Promise<void>(resolve => setTimeout(resolve, 0));
      deadline = performance.now() + 8;
    }
  }
}
