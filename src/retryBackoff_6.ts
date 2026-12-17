// src/retryBackoff.ts

import { exponentialBackoff } from 'exponential-backoff';

/**
 * A self-contained retry/backoff helper using exponential backoff strategy.
 *
 * @param maxAttempts - The maximum number of attempts to make before giving up.
 * @param initialDelay - The initial delay in milliseconds between retries.
 * @param clock - (optional) A function to get the current time in milliseconds. Default to `Date.now`.
 */
export const createRetryBackoff = (
  maxAttempts: number,
  initialDelay: number,
  clock = Date.now
) =>
  exponentialBackoff({ maxAttempts, initialDelay, clock });
