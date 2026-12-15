/**
 * A helper function for implementing retry with exponential backoff.
 *
 * @param maxRetries - The maximum number of retries to attempt.
 * @param initialDelay - The initial delay to wait before retrying in milliseconds.
 * @param delayMultiplier - The multiplier to apply to the delay between retries.
 * @returns A function that takes a callback and attempts to repeatedly call it until it succeeds or reaches the maximum number of retries.
 */
export const retryBackoff = (
  maxRetries: number,
  initialDelay: number,
  delayMultiplier: number
) => {
  let attempts = 0;

  return async (callback: () => Promise<void>) => {
    while (attempts < maxRetries) {
      try {
        await callback();
        break;
      } catch (error) {
        const delay = Math.pow(delayMultiplier, attempts) * initialDelay;
        await new Promise((resolve) => setTimeout(resolve, delay));
        attempts++;
      }
    }

    if (attempts === maxRetries) {
      throw new Error(`Failed after ${maxRetries} retries`);
    }
  };
};
