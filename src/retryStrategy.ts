// src/retryStrategy.ts

/**
 * Represents a retry strategy, containing relevant information for the retry process.
 */
export type RetryStrategy = {
  /**
   * The maximum number of retries allowed.
   */
  maxAttempts: number;

  /**
   * The backoff strategy for calculating the delay between retries.
   */
  backoffStrategy: 'fixed' | 'exponential' | 'custom';

  /**
   * The initial delay in milliseconds before the first retry.
   */
  initialDelay?: number;

  /**
   * The delay increment in milliseconds for each retry, if the backoffStrategy is 'exponential'.
   */
  delayIncrement?: number;

  /**
   * Custom function for calculating the delay between retries, if the backoffStrategy is 'custom'.
   */
  customDelayGenerator?: (attempt: number) => number;

  /**
   * Determines whether to use a dead-letter queue for failed retries.
   */
  useDeadLetterQueue: boolean;
};
