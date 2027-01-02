/**
 * Normalizes a string to fit schema guards.
 *
 * This utility makes a string lowercase, removes leading and trailing whitespace,
 * and replaces internal whitespace with underscores. It's used to ensure consistent
 * and predictable schema guard matches.
 *
 * @param {string} str - The string to normalize.
 * @returns {string} The normalized string.
 */
export const normalizeString = (str: string): string => {
  return str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_');
};
