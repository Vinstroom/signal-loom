// src/timeUtils.ts

/**
 * Returns the current timestamp in ISO 8601 format.
 * @returns {string} The current timestamp.
 */
export function getCurrentTime(): string {
  return new Date().toISOString();
}

/**
 * Returns the timestamp 'seconds' number of seconds ago.
 * @param {number} seconds - The number of seconds ago.
 * @returns {string} The timestamp.
 */
export function getTimeAgo(seconds: number): string {
  const date = new Date();
  date.setSeconds(date.getSeconds() - seconds);
  return date.toISOString();
}

/**
 * Calculates and returns the retry delay in seconds for a given attempt.
 * Uses exponential backoff with jitter for better distribution and fairness.
 * @param {number} attempt - The current retry attempt.
 * @param {number} maxRetries - The maximum number of retries allowed.
 * @param {number} [baseDelay=1] - The base delay in seconds.
 * @param {number} [jitterFactor=0.2] - The jitter factor for better distribution.
 * @returns {number} The retry delay in seconds.
 */
export function calculateRetryDelay(
  attempt: number,
  maxRetries: number,
  baseDelay = 1,
  jitterFactor = 0.2
): number {
  if (attempt > maxRetries) {
    throw new Error('Attempt number exceeds maximum allowed retries');
  }

  const delay = baseDelay * (2 ** attempt - 1);
  const jitter = delay * jitterFactor * (Math.random() - 0.5);
  return Math.min(delay + jitter, 5 * baseDelay);
}

/**
 * Calculates and returns the exponential moving average (EMA) of retry delays.
 * @param {number[]} delays - The list of retry delays in seconds.
 * @param {number} [factor=0.1] - The smoothing factor for EMA calculation.
 * @returns {number} The EMA of retry delays in seconds.
 */
export function calculateRetryDelaysEMA(delays: number[], factor = 0.1): number {
  if (delays.length === 0) {
    return 0;
  }

  let ema = delays[0];
  for (let i = 1; i < delays.length; i++) {
    ema = (factor * delays[i]) + ((1 - factor) * ema);
  }

  return ema;
}
