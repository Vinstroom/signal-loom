import { normalizeString } from './normalizeString_2';

/**
 * Custom error type for retries with dead-letter queues.
 * Extends built-in Error class with additional properties.
 */
export class RetryDeadLetterQueueError extends Error {
  /**
   * Create a new RetryDeadLetterQueueError instance.
   * @param message - Error message.
   * @param cause - The cause of the error (if any).
   * @param retryAttempts - Number of retry attempts made before failing.
   * @param dlqMessage - The message that was sent to the dead-letter queue.
   * @param dlqMessageId - The ID of the message in the dead-letter queue.
   */
  constructor(
    message: string,
    cause?: Error,
    public readonly retryAttempts: number,
    public readonly dlqMessage?: string,
    public readonly dlqMessageId?: string,
  ) {
    super(message, cause);
    this.name = 'RetryDeadLetterQueueError';
    this.normalizeProps();
  }

  /**
   * Normalize and set `dlqMessage` and `dlqMessageId` properties.
   */
  private normalizeProps() {
    this.dlqMessage = this.dlqMessage ? normalizeString(this.dlqMessage) : undefined;
    this.dlqMessageId = this.dlqMessageId ? normalizeString(this.dlqMessageId) : undefined;
  }

  /**
   * Create a statistical summary of this error for rate shaping and delivery logs.
   * @returns An object containing statistics about this error.
   */
  public getStats(): { retryAttempts: number; dlqMessageId: string; errorType: string } {
    return {
      retryAttempts: this.retryAttempts,
      dlqMessageId: this.dlqMessageId ?? 'N/A',
      errorType: this.name,
    };
  }
}
