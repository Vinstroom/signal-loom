/**
 * A compact data structure representing retries with dead-letter queues.
 */
export type RetryDeadLetterQueue<T> = {
  /**
   * The maximum number of retries allowed before sending to the dead-letter queue.
   */
  maxRetries: number;

  /**
   * The dead-letter queue to send messages to when the maximum number of retries is reached.
   */
  dlq: (message: T) => void;

  /**
   * A function to calculate the backoff time for the next retry.
   */
  backoff: (attempt: number) => number;

  /**
   * The current number of retries for the message.
   */
  currentRetry: number;
};
