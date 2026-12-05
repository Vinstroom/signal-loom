/**
 * Calculates the next retry time based on the current time and given backoff parameters.
 *
 * @param currentTime - The current time in milliseconds since the Unix Epoch.
 * @param backoff - The backoff time in milliseconds.
 * @param attempt - The current retry attempt number.
 * @returns The next retry time in milliseconds since the Unix Epoch.
 */
export const calculateRetryTime = (
  currentTime: number,
  backoff: number,
  attempt: number
): number => {
  return currentTime + backoff * Math.pow(2, attempt - 1);
};

/**
 * Gets the current time in milliseconds since the Unix Epoch.
 *
 * @returns The current time in milliseconds since the Unix Epoch.
 */
export const getCurrentTime = (): number => {
  return Date.now();
};
