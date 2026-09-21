/** The synchronous entry points remain useful for small fixtures and tooling. */
export function finishWork<T>(work: Generator<number, T>): T {
  let next = work.next();
  while (!next.done) next = work.next();
  return next.value;
}

/** Bound CPU bursts; progress is tied to completed work, never to a timer. */
export async function runLoadingWork<T>(work: Generator<number, T>, report: (fraction: number) => Promise<void>) {
  let deadline = performance.now() + 8;
  for (;;) {
    const next = work.next();
    if (next.done) { await report(1); return next.value; }
    if (performance.now() >= deadline) {
      await report(next.value);
      // Also yield when the caller only records progress without painting it.
      await new Promise<void>(resolve => setTimeout(resolve, 0));
      deadline = performance.now() + 8;
    }
  }
}
