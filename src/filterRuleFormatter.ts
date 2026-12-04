// src/filterRuleFormatter.ts

/**
 * Formats filter rules for human-readable output.
 */

export function filterRuleFormatter(rules: FilterRule[]): string {
  return rules
    .map(
      rule =>
        `Rule: "${rule.ruleName}", ${rule.operator} "${rule.field}", ${
          rule.enabled ? 'enabled' : 'disabled'
        }`
    )
    .join('\n');
}
