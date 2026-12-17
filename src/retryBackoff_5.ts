/**
 * A module providing exponential backoff with jitter for retries.
 */
import { randomUUID } from 'crypto';

/**
 * nommeBackoff options
 */
type RetryBackoffOptions = {
  /**
   * Minimum delay between retries in milliseconds.
   */
  minDelay: number;
  /**
   * Maximum delay between retries in milliseconds.
   */
  maxDelay: number;
  /**
   * Multiplier for each retry delay.
   */
  multiplier?: number;
  /**
   * Maximum number of retries.
   */
  maxRetries?: number;
};

/**
 * Calculates the next retry delay with exponential backoff and jitter.
 * @param attempt - The current retry attempt number.
 * @param options - The retry options.
 * @returns The next retry delay in milliseconds.
 */
export function calculateRetryDelay(attempt: number, options: RetryBackoffOptions): number {
  const { minDelay, maxDelay, multiplier = 2 } = options;
  const baseDelay = Math.min(minDelay * Math.pow(multiplier, attempt), maxDelay);
  const jitter = Math.floor(Math.random() * baseDelay);
  return baseDelay + jitter;
}

/**
 * Generates a unique identifier for the current retry attempt.
 * @param attempt - The current retry attempt number.
 * @returns A unique UUID for the retry attempt.
 */
export function generateRetryId(attempt: number): string {
  return `${randomUUID()}-${attempt}`;
}
