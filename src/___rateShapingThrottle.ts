/**
 * Creates a throttled iterator that controls the rate of event emission based on a configured rate limit.
 *
 * @param {IterableIterator<any>} iterator - The source iterator to throttle.
 * @param {number} limit - The maximum number of events to emit in the given duration.
 * @param {number} durationMs - The duration in milliseconds over which `limit` events can be emitted.
 * @returns {IterableIterator<any>} A throttled iterator that emits events at the configured rate.
 */
export function* createRateShapingThrottleIterator(
  iterator: IterableIterator<any>,
  limit: number,
  durationMs: number
): IterableIterator<any> {
  const buffer: Array<any> = [];
  let startTime: number = Date.now();
  let emittedCount: number = 0;

  for (const value of iterator) {
    if (emittedCount < limit) {
      buffer.push(value);
      emittedCount++;
    } else if (Date.now() - startTime >= durationMs) {
      startTime = Date.now();
      emittedCount = 0;
      buffer.length = 0;
    }

    if (emittedCount <= limit) {
      yield* buffer;
    }
  }
}
