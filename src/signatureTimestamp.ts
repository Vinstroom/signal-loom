// src/signatureTimestamp.ts

/**
 * Returns the current timestamp in ISO 8601 format.
 * @returns {string} Current timestamp in ISO 8601 format.
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Parses an ISO 8601 timestamp and returns a Date object.
 * @param {string} timestamp - The timestamp to parse.
 * @returns {Date} The parsed Date object.
 */
export function parseTimestamp(timestamp: string): Date {
  return new Date(timestamp);
}
