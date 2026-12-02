import { sleep } from './utils.js';

/**
 * Generate a backoff time in milliseconds based on the given attempt number.
 * @param attempt - The current attempt number.
 * @param maxAttempts - The maximum number of attempts.
 * @param initialDelayMs - The initial delay in milliseconds.
 * @param maxDelayMs - The maximum delay in milliseconds.
 * @returns The backoff time in milliseconds.
 */
export const generateBackoffTime = (
  attempt: number,
  maxAttempts: number,
  initialDelayMs: number,
  maxDelayMs: number
): number => {
  const backoffTime = Math.min(initialDelayMs + attempt * initialDelayMs, maxDelayMs);
  return backoffTime;
};

/**
 * Retry an asynchronous operation with exponential backoff.
 * @param operation - The asynchronous operation to retry.
 * @param maxAttempts - The maximum number of attempts.
 * @param initialDelayMs - The initial delay in milliseconds.
 * @param maxDelayMs - The maximum delay in milliseconds.
 * @param onRetry - A callback to handle each retry.
 * @returns The result of the successful operation or the last error.
 */
export const retryWithBackoff = async <T>(
  operation: () => Promise<T>,
  maxAttempts: number,
  initialDelayMs: number,
  maxDelayMs: number,
  onRetry?: (attempt: number, error: Error) => void
): Promise<T | Error> => {
  let attempt = 1;
  while (attempt <= maxAttempts) {
    try {
      return await operation();
    } catch (error) {
      onRetry?.(attempt, error);
      const backoffTime = generateBackoffTime(attempt, maxAttempts, initialDelayMs, maxDelayMs);
      await sleep(backoffTime);
      attempt++;
    }
  }
  return new Error('Maximum number of attempts reached');
};
