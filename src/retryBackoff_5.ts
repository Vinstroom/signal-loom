// src/retryBackoff.ts

import { delay } from 'node:timers/promises';

/**
 * Creates a retry backoff strategy with exponential delay.
 * @param initialDelay The initial delay in milliseconds.
 * @param maxAttempts The maximum number of attempts.
 * @returns A promise that resolves after a delay, unless the maximum number of attempts has been reached.
 */
export async function retryBackoff(initialDelay: number, maxAttempts: number): Promise<number> {
  let attempt = 1;
  while (attempt <= maxAttempts) {
    try {
      return attempt;
    } catch (error) {
      if (attempt >= maxAttempts) {
        throw error;
      }
      await delay(initialDelay * Math.pow(2, attempt - 1));
      attempt++;
    }
  }
}
