import { randomUUID } from 'node:crypto';

/**
 * Represents a serialized record for rate shaping or delivery log entries.
 * This helper ensures consistent JSON serialization with timestamp and UUID.
 */
export interface SerializationRecord {
  /** Unique identifier for the record */
  id: string;
  /** ISO 8601 timestamp of when the record was created */
  timestamp: string;
  /** The payload or message content */
  payload: unknown;
  /** Optional metadata for filtering or tracing */
  metadata?: Record<string, unknown>;
}

/**
 * Creates a serialized record with an auto-generated UUID and current timestamp.
 * @param payload - The data to include in the record
 * @param metadata - Optional metadata to attach
 * @returns A SerializationRecord instance
 */
export function createSerializationRecord(
  payload: unknown,
  metadata?: Record<string, unknown>
): SerializationRecord {
  return {
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    payload,
    ...(metadata !== undefined ? { metadata } : {}),
  };
}

/**
 * Serializes a record to a JSON string with optional pretty-printing.
 * Throws if the payload cannot be serialized.
 * @param record - The record to serialize
 * @param pretty - If true, formats with 2-space indentation
 * @returns A JSON string
 */
export function serializeRecord(
  record: SerializationRecord,
  pretty: boolean = false
): string {
  try {
    return pretty
      ? JSON.stringify(record, null, 2)
      : JSON.stringify(record);
  } catch (error) {
    throw new Error(
      `Failed to serialize record: ${(error as Error).message}`
    );
  }
}

/**
 * Deserializes a JSON string back into a SerializationRecord.
 * Validates that the result has the required 'id', 'timestamp', and 'payload' fields.
 * @param json - The JSON string to parse
 * @returns A SerializationRecord instance
 * @throws If parsing fails or required fields are missing
 */
export function deserializeRecord(json: string): SerializationRecord {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (error) {
    throw new Error(
      `Failed to parse JSON: ${(error as Error).message}`
    );
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('id' in parsed) ||
    !('timestamp' in parsed) ||
    !('payload' in parsed)
  ) {
    throw new Error('Invalid serialization record: missing required fields');
  }

  const record = parsed as SerializationRecord;

  if (typeof record.id !== 'string' || typeof record.timestamp !== 'string') {
    throw new Error(
      'Invalid serialization record: id and timestamp must be strings'
    );
  }

  return record;
}
