import fs from 'fs-extra';
import { parse } from 'json5';

/**
 * Loads and parses filter rule configuration from a given file path asynchronously.
 * @param filePath - The path to the filter rule configuration file.
 * @returns The parsed filter rule configuration.
 */
export async function loadFilterRuleConfig(filePath: string): Promise<FilterRuleConfig> {
  const fileContent = await fs.readFile(filePath, 'utf8');
  return parse(fileContent) as FilterRuleConfig;
}

/**
 * Represents the filter rule configuration.
 */
export type FilterRuleConfig = {
  rules: FilterRule[];
  // Add other configuration properties as needed.
};

/**
 * Represents a single filter rule.
 */
export type FilterRule = {
  id: string;
  eventTypes: string[];
  // Add other filter rule properties as needed.
};
