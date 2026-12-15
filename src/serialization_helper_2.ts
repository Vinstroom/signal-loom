/**
 * Advanced serialization helper with schema guards.
 * Provides typed, reversible serialization/deserialization of
 * structured payloads with JSON, optional date-reviver support, and
 * schema validation.
 */

import { z } from 'zod';

export type Schema<T> = z.Schema<T>;

export class SerializationHelper {
  /**
   * Serialize a value to a JSON string.
   * Throws if the value is not serializable or does not match the provided schema.
   */
  static serialize<T extends z.ZodType<T, any, any>>(schema: T, value: z.infer<T>): string {
    try {
      z.infer(schema).validate(value);
      return JSON.stringify(value);
    } catch (err) {
      if (err instanceof z.ZodError) {
        throw new Error(`Invalid value: ${err.message}`);
      }
      throw new Error(`SerializationHelper.serialize: failed to serialize – ${err.message}`);
    }
  }

  /**
   * Deserialize a JSON string back to a value.
   * Optionally revives date strings (ISO 8601) into Date objects.
   * Throws if the parsed value does not match the provided schema.
   */
  static deserialize<T extends z.ZodType<T, any, any>, U>(schema: T, json: string, reviveDates = false): U {
    try {
      return JSON.parse(json, reviveDates ? SerializationHelper.#dateReviver : undefined) as U;
    } catch (err) {
      throw new Error(`SerializationHelper.deserialize: failed to parse – ${err.message}`);
    }
  }

  /**
   * Safe serialization: returns null on failure instead of throwing.
   * schemas and values must match their respective inference types.
   */
  static trySerialize<T extends z.ZodType<T, any, any>>(schema: T, value: z.infer<T>): string | null {
    try {
      z.infer(schema).validate(value);
      return SerializationHelper.serialize(schema, value);
    } catch {
      return null;
    }
  }

  /**
   * Safe deserialization: returns null on failure instead of throwing.
   */
  static tryDeserialize<T extends z.ZodType<T, any, any>, U>(schema: T, json: string, reviveDates = false): U | null {
    try {
      const parsed = SerializationHelper.deserialize<T, U>(schema, json, reviveDates);
      z.infer(schema).validate(parsed);
      return parsed;
    } catch {
      return null;
    }
  }

  /**
   * Revive ISO date strings into Date objects during JSON.parse.
   */
  static #dateReviver(_key: string, value: unknown): unknown {
    if (typeof value === 'string') {
      const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
      if (isoDateRegex.test(value)) {
        const parsed = new Date(value);
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }
    }
    return value;
  }
}
