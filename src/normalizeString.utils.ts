import { isString, isNullOrUndefined } from 'lodash-es';

/**
 * Normalizes a given string according to configuration and handles null/undefined or non-string inputs.
 *
 * @param {string | null | undefined} str - The string to normalize.
 * @param {NormalizeConfig} [config={}] - The normalization configuration.
 * @returns {string | null} The normalized string, or null if the input was null, undefined, or non-string.
 */
export const normalizeString = (str: string | null | undefined, config: NormalizeConfig = {}): string | null => {
  if (isNullOrUndefined(str) || !isString(str)) {
    return null;
  }

  const { toLower = true, trim = false } = config;

  if (toLower) {
    str = str.toLowerCase();
  }

  return trim ? str.trim() : str;
};

/**
 * Configuration object for normalizing strings.
 */
export interface NormalizeConfig {
  /**
   * Whether to convert the string to lower case.
   */
  toLower?: boolean;

  /**
   * Whether to trim the string.
   */
  trim?: boolean;
}
