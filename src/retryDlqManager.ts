import { EventEmitter } from 'events';
import { RetryDlqConfig } from './retryDlqConfig';
import { getRetryDlqSerializer } from './retryDlqSerializer';
import { DeadLetterQueueItem } from './retryDlqTypes';

/**
 * Manages dead-letter queues for retries.
 */
export class RetryDlqManager {
  private emitter: EventEmitter;
  private config: RetryDlqConfig;
  private dlq: DeadLetterQueueItem[] = [];

  /**
   * Creates a new instance of RetryDlqManager.
   * @param config - The dead-letter queue configuration.
   * @param emitter - The event emitter to use for publishing dead-letter events.
   */
  constructor(config: RetryDlqConfig, emitter: EventEmitter) {
    this.config = config;
    this.emitter = emitter;
  }

  /**
   * Adds a message to the dead-letter queue.
   * @param message - The message to add to the queue.
   */
  public addToDlq(message: object): void {
    this.dlq.push({ message, timestamp: Date.now() });
    this.publishDlqEvent();
  }

  /**
   * Retrieves the dead-letter queue items.
   * @returns The dead-letter queue items.
   */
  public getDlqItems(): DeadLetterQueueItem[] {
    return this.dlq;
  }

  /**
   * Clears the dead-letter queue.
   */
  public clearDlq(): void {
    this.dlq = [];
    this.publishDlqEvent();
  }

  private publishDlqEvent(): void {
    if (this.dlq.length > 0) {
      const serializer = getRetryDlqSerializer(this.config.serializer);
      const dlqEvent = serializer.serialize(this.dlq);
      this.emitter.emit('retryDlq', dlqEvent);
    }
  }
}
