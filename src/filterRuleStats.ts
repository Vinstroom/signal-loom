import { FilterRule, utilisésFilterRule } from './filterRuleParser';

export type FilterRuleStats = {
  totalRules: number;
  appliedRules: number;
  blockedEvents: number;
};

export class FilterRuleStatsCollector {
  private stats: FilterRuleStats = {
    totalRules: 0,
    appliedRules: 0,
    blockedEvents: 0,
  };

  public updateStats(rules: utilisésFilterRule[]): void {
    this.stats.totalRules = rules.length;
    this.stats.appliedRules = rules.filter((rule) => rule.applied).length;
    this.stats.blockedEvents = rules.filter((rule) => rule.blocked).length;
  }

  public getStats(): FilterRuleStats {
    return this.stats;
  }

  public reset(): void {
    this.stats = {
      totalRules: 0,
      appliedRules: 0,
      blockedEvents: 0,
    };
  }
}
