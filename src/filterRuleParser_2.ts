import { FilterRule } from './filterRule';
import { normalizeString } from './normalizeString.utils';

export type FilterRuleMatch = {
  name: string;
  value: string;
  matches: boolean;
};

export function parseFilterRule(input: string): FilterRule {
  if (typeof input !== 'string') {
    throw new TypeError('Filter rule must be a string');
  }

  try {
    const parsedRule: FilterRule = JSON.parse(input);

    if (!parsedRule.rules || !Array.isArray(parsedRule.rules)) {
      throw new TypeError('Filter rule must contain an array of rules');
    }

    return parsedRule;
  } catch {
    throw new SyntaxError('Invalid JSON in filter rule');
  }
}

export function getFilterRuleMatches(filterRule: FilterRule, input: string): FilterRuleMatch[] {
  const rules = filterRule.rules.map((rule) => {
    const { name, value, matches } = normalizeString(input, rule);
    return { name, value, matches };
  });

  return rules;
}
