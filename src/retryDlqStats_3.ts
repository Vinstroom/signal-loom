// src/retryDlqStats.ts

import { DateTime } from 'luxon';
import { RetryDlqFormatter, RetryDlqEntry } from './retryDlqFormatter';
import { RateShapingDeliveryLogFormatter } from './rateShapingDeliveryLogFormatter';

/**
 * Calculates statistics for dead-letter queue retries.
 */
export class RetryDlqStats {
  private readonly formatter: RetryDlqFormatter;
  private readonly startTime: DateTime;

  constructor(formatter: RetryDlqFormatter, startTime: DateTime) {
    this.formatter = formatter;
    this.startTime = startTime;
  }

  /**
   * Calculates the total number of retries since the start.
   * @returns The total number of retries.
   */
  public totalRetries(): number {
    return this.formatter.entries().length;
  }

  /**
   * Calculates the number of retries in the last 'interval' minutes.
   * @param interval - The interval in minutes.
   * @returns The number of retries in the last 'interval' minutes.
   */
  public intervalRetries(interval: number): number {
    const now = DateTime.local();
    const cutoff = now.minusMinutes(interval);
    let count = 0;
    for (const entry of this.formatter.entries()) {
      if (entry.createdAt.isAfter(cutoff)) {
        count++;
      }
    }
    return count;
  }

  /**
   * Calculates the average retry interval in minutes.
   * @returns The average retry interval in minutes.
   */
  public averageRetryInterval(): number {
    const now = DateTime.local();
    const firstRetry = this.formatter.entries()[0].createdAt;
    const seconds = Math.round(now.diff(firstRetry).as('seconds'));
    return seconds / (this.totalRetries() - 1);
  }

  /**
   * Formats the statistics as a string.
   * @param formatter - The delivery log formatter.
   * @returns The formatted statistics.
   */
  public format(formatter: RateShapingDeliveryLogFormatter): string {
    const now = DateTime.local();
    const uptime = now.diff(this.startTime).as('minutes');
    return `${formatter.timestamp(now)} ${formatter.label('Uptime')} ${uptime} ${formatter.label('minutes')}\n` +
      `${formatter.label('Total Retries')} ${this.totalRetries()}\n` +
      `${formatter.label('Last 5m Retries')} ${this.intervalRetries(5)}\n` +
      `${formatter.label('Avg Retry Interval')} ${this.averageRetryInterval()} ${formatter.label('seconds')}`;
  }
}
