import { AssertionError } from 'node:assert';

/** Errors related to filter rules. */
export enum FilterRuleError {
  InvalidRuleString = 'Invalid filter rule string',
  InvalidSyntax = (rule: string) => `Invalid filter rule syntax: ${rule}`,
  InvalidType = (key: string, type: string, value: unknown) =>
    `Invalid type for key '${key}'. Expected string, number, boolean, or regular expression, but got '${type}' (${value})`,
}

/** Parse and validate filtering rules including regular expressions. */
export type FilterRule = Record<string, string | boolean | number | RegExp>;

/**
 * Parse raw rule string into FilterRule object, supporting regex patterns.
 * @throws {Error} If rule string is invalid or has invalid syntax.
 * @throws {FilterRuleError.InvalidType} If an invalid type is encountered.
 */
export function parseFilterRule(ruleString: string): FilterRule {
  if (typeof ruleString !== 'string' || !ruleString.trim()) {
    throw new Error(FilterRuleError.InvalidRuleString);
  }

  const regex = /^(\w+):(\S+(\.\/[gimuy]))?(\s*,\s*(\w+):(\S+(\.\/[gimuy]))?)?$/;
  const match = ruleString.match(regex);

  if (!match) {
    throw new Error(FilterRuleError.InvalidSyntax(ruleString));
  }

  const [, key, value, flags, key2, value2, flags2] = match;
  const parsedRule: FilterRule = {};

  try {
    parsedRule[key] = parseRuleValue(value, flags);
    if (key2) {
      parsedRule[key2] = parseRuleValue(value2, flags2);
    }
  } catch (error) {
    if (error instanceof AssertionError) {
      throw new Error(FilterRuleError.InvalidType(key, typeof error.message, error.message));
    }
    throw error;
  }

  return parsedRule;
}

/**
 * Parse a rule value and return a string, boolean, number, or RegExp.
 * @throws {AssertionError} If the value cannot be parsed as a string, boolean, number, or regular expression.
 */
function parseRuleValue(value: string | undefined, flags?: string): string | boolean | number | RegExp {
  if (value && value.startsWith('/')) {
    const regexp = new RegExp(value, flags || '');
    assert(regexp.test(value), 'Invalid regular expression');
    return regexp;
  }

  switch (value) {
    case 'true':
    case 'false':
      return value === 'true';
    default:
      const parsedNumber = Number(value);
      if (!isNaN(parsedNumber)) {
        return parsedNumber;
      }
      return value;
  }
}

/** Check if an event matches the given filter rules. */
import { FilterRule } from './filterRule';
export function isFilterMatch(event: Record<string, unknown>, rules: FilterRule[]): boolean {
  return rules.every((rule) => {
    for (const [key, value] of Object.entries(rule)) {
      if (typeof value === 'regexp') {
        if (!value.test(event[key])) {
          return false;
        }
      } else if (event[key] !== value) {
        return false;
      }
    }
    return true;
  });
}
