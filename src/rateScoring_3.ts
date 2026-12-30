/**
 * Calculates a scoring value based on the rate of incoming events.
 * @param currentIncomingRate - The current rate of incoming events.
 * @param allowedRate - The allowed rate for incoming events.
 * @returns The scoring value between 0 (lowest) and 1 (highest).
 */
export function calculateRateScore(currentIncomingRate: number, allowedRate: number): number {
  // Ensure currentIncomingRate is not undefined or NaN
  if (!currentIncomingRate || isNaN(currentIncomingRate)) {
    throw new Error('Invalid currentIncomingRate');
  }

  // Ensure allowedRate is not undefined or NaN
  if (!allowedRate || isNaN(allowedRate)) {
    throw new Error('Invalid allowedRate');
  }

  // Calculate the score as a percentage of the allowed rate
  const score = (1 - (currentIncomingRate / allowedRate)) * 100;

  // Ensure score is within the valid range [0, 100]
  return Math.max(0, Math.min(100, score));
}
