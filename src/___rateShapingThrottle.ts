import { DateTime } from 'luxon';
import { createRetryIterator } from './retryIterator'; // Import retry iterator

/**
 * Creates a throttled and retrying iterator that controls the rate of event emission based on a configured rate limit.
 * If an event is rejected due to rate limiting, it will be retried.
 *
 * @param {IterableIterator<any>} iterator - The source iterator to throttle and retry.
 * @param {number} limit - The maximum number of events to emit in the given duration.
 * @param {number} durationMs - The duration in milliseconds over which `limit` events can be emitted.
 * @param {number} maxRetries - Maximum number of retries for rate-shaped events.
 * @returns {IterableIterator<any>} A throttled and retrying iterator that emits events at the configured rate.
 */
export function* createRateShapingThrottleIterator(
  iterator: IterableIterator<any>,
  limit: number,
  durationMs: number,
  maxRetries: number
): IterableIterator<any> {
  const buffer: Array<any> = [];
  const startTime = DateTime.local();
  let retryCount = 0;

  for (const value of createRetryIterator(iterator, maxRetries)) {
    if (buffer.length < limit) {
      buffer.push(value);
    } else if (startTime.plus({ milliseconds: durationMs }).diffNow().as('milliseconds') >= 0) {
      startTime.setToNow();
      buffer.length = 0;
    }

    if (buffer.length <= limit) {
      yield* buffer;
    } else {
      // Retry rejected events
      yield { type: 'RETRY', value };
      retryCount++;
    }
  }
}
