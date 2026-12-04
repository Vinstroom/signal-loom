/**
 * Deserializes and validates input payloads.
 * @module inputValidator
 */

import { validate } from 'jsonschema';

/**
 * Validates input payload using provided schema.
 * @param payload - Input payload.
 * @param schema - Validation schema.
 * @throws {ValidationError } If payload fails validation.
 */
export function validatePayload(
  payload: object,
  schema: import('jsonschema').ValidationSchema
): void {
  const result = validate(payload, schema, { throwError: true });
  if (result.errors.length > 0) {
    throw new Error(`Payload validation failed: ${result.errors.join(', ')}`);
  }
}
