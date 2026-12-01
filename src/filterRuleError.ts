import type { FilterRule } from './filterRuleParser';

export class FilterRuleError extends Error {
  constructor(
    public readonly rule: FilterRule,
    public readonly message: string,
  ) {
    super(`Filter rule failed: ${message}`);
  }
}
