import { DateTime } from 'luxon'; // Added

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
  const startTime = DateTime.local(); // Use Luxon for better date/time utilities

  for (const value of iterator) {
    if (buffer.length < limit) {
      buffer.push(value);
    } else if (startTime.plus({ milliseconds: durationMs }).diffNow().as('milliseconds') >= 0) {
      // Reset buffer and emitted count when rate limit duration has passed
      startTime.setToNow();
      buffer.length = 0;
    }

    if (buffer.length <= limit) {
      yield* buffer;
    }
  }
}
