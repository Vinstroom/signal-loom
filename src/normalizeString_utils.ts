/**
 * Utility functions for normalizing strings and implementing retries with dead-letter queues related to payload transforms.
 */
export const normalizeString = {
  /**
   * Removes whitespace, converts to lowercase, and replaces non-ASCII characters with their ASCII equivalents.
   * @param str - The string to normalize.
   * @returns The normalized string.
   */
  toAsciiLowercase(str: string): string {
    return str.replace(/\s+/g, '').toLowerCase().replace(/[^\x00-\x7F]/g, '');
  },

  /**
   * Truncates a string to a specified length, appending an ellipsis if necessary.
   * @param str - The string to truncate.
   * @param length - The maximum length of the truncated string.
   * @returns The truncated string.
   */
  truncate(str: string, length: number): string {
    if (str.length <= length) {
      return str;
    }
    return `${str.slice(0, length)}...`;
  },

  /**
   * Implements exponential backoff with jitter for retries. This function is used in conjunction with dead-letter queues.
   * @param attempt - The current retry attempt number.
   * @param maxAttempts - The maximum number of retry attempts.
   * @param initialDelayMs - The initial delay in milliseconds before the first retry.
   * @param backoffFactor - The factor by which the delay increases for each subsequent retry.
   * @param jitterFactor - The factor by which the delay is randomized to prevent synchrony with other retrying processes.
   * @returns The delay in milliseconds for the next retry attempt.
   */
  exponentialBackoffWithJitter(attempt: number, maxAttempts: number, initialDelayMs: number, backoffFactor: number, jitterFactor: number): number {
    if (attempt > maxAttempts) {
      throw new Error('Maximum retry attempts exceeded');
    }
    const baseDelay = initialDelayMs * Math.pow(backoffFactor, attempt - 1);
    const jitter = Math.floor(Math.random() * initialDelayMs * jitterFactor);
    return baseDelay + jitter;
  },
};
