/**
 * Normalizes a string for payload transforms.
 * @param str - The string to normalize.
 * @returns The normalized string.
 */
export const normalizeString = (str: string): string => {
  return str
    .trim()
    .toLowerCase()
    .replace(/[\W_]+/g, '');
};
