// src/signatureConfigLoader.ts

import { readFileSync } from 'node:fs';
import { parse } from 'node:jsonc';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SignatureVerificationConfig } from './signatureVerifier_2';

/**
 * Loads signature verification config from JSONC file.
 * @param filePath - The path to the config file.
 * @returns The parsed config.
 */
export function loadSignatureConfig(filePath: string): SignatureVerificationConfig {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  filePath = resolve(__dirname, filePath);

  const configText = readFileSync(filePath, 'utf-8');
  const config = parse(configText) as SignatureVerificationConfig;

  // Validate config here, if necessary.

  return config;
}
