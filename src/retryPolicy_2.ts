/**
 * Config for retry policies with dead-letter queues.
 */
export interface RetryPolicyConfig {
  /**
   * Maximum number of retries before sending to dead-letter queue.
   */
  maxRetries: number;

  /**
   * Delay between retries, following exponential backoff (in milliseconds).
   */
  backoffStrategy: {
    initialDelay: number;
    multiplier: number;
    maxDelay: number;
  };

  /**
   * Dead-letter queue priority for failed messages.
   */
  dlqPriority: number;
}

/**
 * Loads and validates the retry policy configuration.
 * @param config - Configuration object to load and validate.
 * @returns Validated and complete retry policy config.
 * @throws {Error} If the configuration is invalid.
 */
export function loadRetryPolicyConfig(config: Partial<RetryPolicyConfig>): RetryPolicyConfig {
  const requiredKeys = ['maxRetries', 'backoffStrategy', 'dlqPriority'];
  for (const key of requiredKeys) {
    if (!(key in config)) {
      throw new Error(`Missing required key: ${key}`);
    }
  }

  const { maxRetries, backoffStrategy, dlqPriority } = config;

  if (typeof maxRetries !== 'number' || maxRetries < 0) {
    throw new Error('maxRetries must be a non-negative number');
  }

  if (
    typeof backoffStrategy !== 'object' ||
    typeof backoffStrategy.initialDelay !== 'number' ||
    typeof backoffStrategy.multiplier !== 'number' ||
    typeof backoffStrategy.maxDelay !== 'number'
  ) {
    throw new Error('backoffStrategy must be an object with valid delay properties');
  }

  if (typeof dlqPriority !== 'number' || dlqPriority < 0) {
    throw new Error('dlqPriority must be a non-negative number');
  }

  return {
    maxRetries,
    backoffStrategy,
    dlqPriority,
  };
}
