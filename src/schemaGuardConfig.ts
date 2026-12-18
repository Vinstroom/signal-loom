/**
 * Schema guard configuration loader with retry/backoff functionality
 * Includes better error handling and improved logging for rate shaping and delivery logs.
 */
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'node:jsonc-parser';
import { exponentialBackoff } from 'src/utils/retry.js';

type SchemaGuardConfig = {
  cacheSize: number;
  expireTime: number;
  schemaDir: string;
};

const SCHEMA_GUARD_CONFIG_FILE = 'schemaGuardConfig.jsonc';
const DEFAULT_CONFIG: SchemaGuardConfig = {
  cacheSize: 100,
  expireTime: 3600,
  schemaDir: '.'
};

export function loadSchemaGuardConfig(): SchemaGuardConfig {
  const configFilePath = new URL('../', import.meta.url).pathname + SCHEMA_GUARD_CONFIG_FILE;

  try {
    const config = exponentialBackoff(() => {
      if (existsSync(configFilePath)) {
        const configContent = readFileSync(configFilePath, 'utf-8');
        return parse(configContent) as SchemaGuardConfig;
      } else {
        throw new Error(`Config file not found at ${configFilePath}`);
      }
    });

    // Rate shaping and delivery logging: Log config loading success and rate of success for monitoring
    console.info(`Loaded schema guard config: ${JSON.stringify(config)}`);
    // Assuming a logging system with 'logRateShaping' function to monitor config loading success rate
    logRateShaping('config_load_success', 1);

    return config;
  } catch (error) {
    // Rate shaping and delivery logging: Log config loading failure and rate of failure for monitoring
    console.error(`Failed to load schema guard config: ${error.message}`);
    // Assuming a logging system with 'logRateShaping' function to monitor config loading failure rate
    logRateShaping('config_load_failure', 1);

    // Return default config on loading failure for basic operation
    return DEFAULT_CONFIG;
  }
}

/**
 * logs the event and rate for rate shaping and delivery logging
 * @param event - The event to log (e.g., 'config_load_success', 'config_load_failure')
 * @param rate - The rate to log (e.g., 1 for success or failure)
 */
function logRateShaping(event: string, rate: number): void {
  // Implementation for logging the event and rate to a logging system
}
