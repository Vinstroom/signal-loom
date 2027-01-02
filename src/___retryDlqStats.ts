/**
 * Retry Dead-Letter Queue (DLQ) statistics tracking and aggregation.
 */
export type RetryDlqStats = {
  totalRetries: number;
  successfulRedeliveries: number;
  failedRedeliveries: number;
};

/**
 * Initializes a new instance of retry DLQ stats.
 * @returns A new instance of retry DLQ stats.
 */
export const initRetryDlqStats = (): RetryDlqStats => ({
  totalRetries: 0,
  successfulRedeliveries: 0,
  failedRedeliveries: 0,
});

/**
 * Updates the retry DLQ stats based on the result of a redelivery attempt.
 * @param stats - The current retry DLQ stats.
 * @param result - The outcome of the redelivery attempt ('success' or 'failure').
 */
export const updateRetryDlqStats = (
  stats: RetryDlqStats,
  result: 'success' | 'failure'
): RetryDlqStats => {
  const updatedStats = { ...stats };

  if (result === 'success') {
    updatedStats.successfulRedeliveries += 1;
  } else {
    updatedStats.failedRedeliveries += 1;
  }

  updatedStats.totalRetries += 1;

  return updatedStats;
};
