import { randomUUID } from 'node:crypto';

/**
 * Represents a single delivery log entry.
 */
export interface DeliveryLog {
  readonly id: string;
  readonly timestamp: Date;
  readonly eventId: string;
  readonly status: 'queued' | 'delivered' | 'failed' | 'retry';
  readonly destination: string;
  readonly attempt: number;
  readonly error?: string;
}

/**
 * Token bucket rate limiter for controlling webhook delivery rate.
 * Yields delivery log entries as events are processed.
 */
export class RateShapingDeliveryLogs {
  private log: DeliveryLog[] = [];

  // ... (other methods and properties remain the same)

  /**
   * Calculates and returns rate shaping statistics such as token consumption rate,
   * delivery rate, and failure rate. Improved calculation for better accuracy.
   */
  public getStatistics(): {
    tokensConsumedPerSecond: number;
    deliveriesPerSecond: number;
    failuresPerSecond: number;
  } {
    const now = Date.now();
    const logDurationSeconds = (now - this.log[0].timestamp.getTime()) / 1000;
    let tokensConsumed = 0;
    let deliveries = 0;
    let failures = 0;

    for (const log of this.log.filter((log) => now - log.timestamp.getTime() < logDurationSeconds * 1000)) {
      tokensConsumed += log.attempt - 1;
      switch (log.status) {
        case 'delivered':
          deliveries++;
          break;
        case 'failed':
          failures++;
          break;
      }
    }

    return {
      tokensConsumedPerSecond: tokensConsumed / logDurationSeconds,
      deliveriesPerSecond: deliveries / logDurationSeconds,
      failuresPerSecond: failures / logDurationSeconds,
    };
  }
}
