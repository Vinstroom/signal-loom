// src/timeUtils.ts

/**
 * Returns the current timestamp in ISO 8601 format.
 * @returns {string} The current timestamp.
 */
export function getCurrentTime(): string {
  return new Date().toISOString();
}

/**
 * Returns the timestamp ' date ' number of seconds ago.
 * @param {number} seconds - The number of seconds ago.
 * @returns {string} The timestamp.
 */
export function getTimeAgo(seconds: number): string {
  const date = new Date();
  date.setSeconds(date.getSeconds() - seconds);
  return date.toISOString();
}
