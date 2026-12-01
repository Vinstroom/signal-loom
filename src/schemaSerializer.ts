// src/schemaSerializer.ts

import * as Ajv from 'ajv';
import { SchemaGuardResult } from './schemaGuard';

/**
 * Serialize a schema guard result for storage or transmission.
 *
 * @param result - The schema guard result to serialize.
 * @returns The serialized schema guard result.
 */
export function serializeSchemaGuardResult(result: SchemaGuardResult): string {
  const ajv = new Ajv.default();
  const schema = {
    type: 'object',
    properties: {
      valid: { type: 'boolean' },
      errors: {
        type: 'array',
        items: { type: 'object', properties: { message: { type: 'string' } } },
      },
    },
  };

  const validate = ajv.compile(schema);
  if (!validate(result)) {
    throw new Error('Invalid schema guard result');
  }

  return JSON.stringify(result);
}

/**
 * Deserialize a schema guard result from storage or transmission.
 *
 * @param serialized - The serialized schema guard result.
 * @returns The deserialized schema guard result.
 */
export function deserializeSchemaGuardResult(serialized: string): SchemaGuardResult {
  const result = JSON.parse(serialized);

  const ajv = new Ajv.default();
  const schema = {
    type: 'object',
    properties: {
      valid: { type: 'boolean' },
      errors: {
        type: 'array',
        items: { type: 'object', properties: { message: { type: 'string' } } },
      },
    },
    required: ['valid'],
  };

  const validate = ajv.compile(schema);
  if (!validate(result)) {
    throw new Error('Invalid schema guard result');
  }

  return result;
}
