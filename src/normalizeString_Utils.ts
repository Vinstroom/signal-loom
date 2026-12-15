// src/normalizeString_utils.ts

/**
 * Normalizes a string by stripping leading and trailing whitespace,
 * converting to lowercase and removing consecutive duplicates.
 *
 * @param str - The input string to normalize.
 * @returns The normalized string.
 */
export function normalizeString(str: string): string {
  return str.trim().toLowerCase().replace(/(.)\1+/g, '$1');
}

/**
 * Checks if a string is alphanumeric (letters and numbers) and does not contain any whitespace.
 *
 * @param str - The input string to check.
 * @returns True if the string is alphanumeric and has no whitespace, false otherwise.
 */
export function isAlphanumeric(str: string): boolean {
  return /^[a-z0-9]+$/i.test(str);
}
