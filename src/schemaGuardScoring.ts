import { SchemaGuardConfig } from './schemaGuardConfig';

export type SchemaGuardScore = {
  matches: number;
  errors: number;
  total: number;
};

export function calculateSchemaGuardScore(config: SchemaGuardConfig): SchemaGuardScore {
  let matches = 0;
  let errors = 0;
  let total = 0;

  for (const path of config.paths) {
    for (const rule of path.rules) {
      total++;
      if (rule.match) {
        matches++;
      } else if (rule.error) {
        errors++;
      }
    }
  }

  return { matches, errors, total };
}
