// src/configLoader.ts

import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Loads configuration file as JSON.
 * @param configPath - path to the configuration file
 * @returns Promise<JSON> - resolved JSON config, or rejected with error
 */
export async function loadConfig(configPath: string): Promise<JSON> {
  try {
    const stats = await stat(configPath);
    if (!stats.isFile()) {
      throw new Error(`Config path is not a file: ${configPath}`);
    }
    const data = await readFile(configPath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    throw new Error(`Failed to load config: ${err.message}`);
  }
}
