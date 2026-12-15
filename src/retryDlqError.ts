/**
 * Custom error type for Retry With Dead-Letter Queue failures.
 */
export class RetryDlqError extends Error {
  /**
   * Creates a new instance of RetryDlqError.
   *
   * @param message - The error message.
   * @param previous - The previous error, if any.
   * @param retryCount - The number of retries attempted before this error.
   * @param backoff - The backoff time for the latest retry attempt.
   */
  constructor(
    message: string,
    public readonly previous?: Error,
    public readonly retryCount: number = 0,
    public readonly backoff?: number,
  ) {
    super(message);
  }
}
