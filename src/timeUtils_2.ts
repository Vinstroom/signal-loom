import { z } from "zod";
import { schema } from "./filterRuleValidator";

export type TimeRule = z.infer<typeof schema.Time>;

export function parseTimeRule(rules: TimeRule[]): TimeRule {
  // Parse time rules logic here
  return rules[0]; // Placeholder until implemented
}

export function getCurrentTime(): number {
  return new Date().getTime();
}

export function timeRangeStarts(timeRule: TimeRule): number {
  // Calculate start time based on timeRule
  return getCurrentTime() + timeRule.start; // Placeholder until implemented
}

export function timeRangeEnds(timeRule: TimeRule): number {
  // Calculate end time based on timeRule
  return getCurrentTime() + timeRule.end; // Placeholder until implemented
}
