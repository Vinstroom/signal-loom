/**
 * A simple retry/backoff helper for the webhook router.
 *
 * This function takes a function to execute, a maximum number of retries,
 * and an initial delay in milliseconds. It returns a new function that
 * wraps the provided function with exponential backoff and jitter.
 *
 * @param fn - The function to retry on failure.
 * @param maxRetries - The maximum number of retries to attempt.
 * @param initialDelayMs - The initial delay in milliseconds.
 * @returns A new function that retries with exponential backoff and jitter.
 */
export function retryWithBackoff(
  fn: () => Promise<any>,
  maxRetries: number,
  initialDelayMs: number
): () => Promise<any> {
  let attempts = 0;

  return async () => {
    while (attempts <= maxRetries) {
      try {
        return await fn();
      } catch (err) {
        attempts++;
        const delayMs = initialDelayMs * Math.pow(2, attempts) + Math.floor(Math.random() * initialDelayMs);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
    throw new Error(`All ${maxRetries} retries failed.`);
  };
}
