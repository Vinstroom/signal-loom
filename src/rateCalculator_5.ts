// src/rateCalculator.ts
/**
 * Calculates rate based on given retry metrics.
 *
 * @param totalRetries - Total number of retries.
 * @param failedWithinLastMinute - Number of retries failed within last minute.
 * @param maxRate - Maximum allowed rate per minute.
 * @returns Rate per minute.
 */
export function calculateRate(
  totalRetries: number,
  failedWithinLastMinute: number,
  maxRate: number
): number {
  if (totalRetries === 0) return 0;

  // Calculate rate based on recent failures
  const rate = failedWithinLastMinute / (60 / maxRate);

  // Cap rate at maxRate
  return Math.min(rate, maxRate);
}
