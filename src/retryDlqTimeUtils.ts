/**
 * Time and date utilities for retry and dead-letter queue operations.
 * Provides helpers for calculating retry windows, DLQ expiry, and
 * formatting ISO timestamps for delivery logs.
 */

/**
 * Calculates the absolute deadline for a retry attempt based on the
 * initial attempt time and the total backoff duration.
 *
 * @param initialAttemptTime - The timestamp when the original delivery was attempted.
 * @param totalBackoffMs - The cumulative backoff delay in milliseconds before the retry.
 * @returns The Date representing when the retry should be attempted.
 */
export function calculateRetryDeadline(
  initialAttemptTime: Date,
  totalBackoffMs: number,
): Date {
  return new Date(initialAttemptTime.getTime() + totalBackoffMs);
}

/**
 * Determines whether a retry deadline has passed.
 *
 * @param deadline - The retry deadline to check.
 * @param now - The current time (defaults to `Date.now()`).
 * @returns `true` if the deadline is in the past, otherwise `false`.
 */
export function isRetryDeadlinePassed(
  deadline: Date,
  now: number = Date.now(),
): boolean {
  return deadline.getTime() <= now;
}

/**
 * Calculates the remaining time in milliseconds until a retry deadline.
 * Returns `0` if the deadline has already passed.
 *
 * @param deadline - The retry deadline.
 * @param now - The current time (defaults to `Date.now()`).
 * @returns The remaining milliseconds (non-negative), or the retry window end timestamp if expired.
 */
export function getRemainingRetryTime(
  deadline: Date,
  now: number = Date.now(),
): number | Date {
  const remaining = deadline.getTime() - now;
  return remaining > 0 ? remaining : calculateRetryWindowEnd(deadline);
}

/**
 * Calculates the end of the retry window based on the initial attempt.
 *
 * @param initialAttemptTime - The timestamp when the original delivery was attempted.
 * @param retryWindowMs - The duration of the retry window in milliseconds.
 * @returns The Date representing the end of the retry window.
 */
export function calculateRetryWindowEnd(
  initialAttemptTime: Date,
  retryWindowMs: number,
): Date {
  return new Date(initialAttemptTime.getTime() + retryWindowMs);
}

/**
 * Rest of the file content...
 */
