/**
 * Schema guard configuration loader with retry/backoff functionality
 */
import { readFileSync,existsSync } from 'node:fs';
import { parse } from 'node:jsonc-parser';
import { exponentialBackoff } from 'src/utils/retry.js'; // Assume utils/retry.ts has exponentialBackoff function

type SchemaGuardConfig = {
  cacheSize: number;
  expireTime: number;
  schemaDir: string;
};

const SCHEMA_GUARD_CONFIG_FILE = 'schemaGuardConfig.jsonc';

export function loadSchemaGuardConfig(): SchemaGuardConfig {
  const configFilePath = new URL('../', import.meta.url).pathname + SCHEMA_GUARD_CONFIG_FILE;

  // Wrap in try-catch to handle potential read errors
  try {
    return exponentialBackoff(() => {
      if (existsSync(configFilePath)) {
        const configContent = readFileSync(configFilePath, 'utf-8');
        return parse(configContent) as SchemaGuardConfig;
      } else {
        throw new Error(`Config file not found at ${configFilePath}`);
      }
    });
  } catch (error) {
    console.error(`Unable to load schema guard config: ${error.message}`);
    // Consider throwing a custom exception or returning a default config here
    return {
      cacheSize: 100,
      expireTime: 3600,
      schemaDir: '.'
    };
  }
}
