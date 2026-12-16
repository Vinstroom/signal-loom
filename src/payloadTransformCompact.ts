import type { SchemaGuardResult } from './schemaGuardConfig.js';

/**
 * Compact representation of a payload transform operation.
 * Combines guard result, transform type, metadata into a single flat object
 * to reduce memory overhead when processing large batches of webhook payloads.
 */
export interface PayloadTransformCompact {
  guardResult: SchemaGuardResult; // Used for quick, in-memory access to schema validation results
  transformType: TransformType;
  timestamp: number;
  ruleIndex: number;
  originalSize: number;
  transformedSize: number;
  success: boolean;
}

/** Supported payload transform types */
export type TransformType = 'none' | 'json-stringify' | 'json-parse' | 'base64-encode' | 'base64-decode';

/** Fixed-size buffer for storing a batch of compact records */
export const COMPACT_RECORD_SIZE = 48; // 6 fields × 8 bytes (aligned)

/** Maximum batch size for in-memory compaction */
export const MAX_COMPACT_BATCH = 1024;

/** Get current timestamp in milliseconds */
export const getCurrentTimestamp = (): number => Date.now();

/**
 * Create a compact payload transform record from raw inputs.
 *
 * - Uses `Date.now()` for increased performance.
 * - Guard result is included for quick, in-memory access to schema validation results.
 * - Clamp ruleIndex and sizes to valid ranges.
 * - Returns a minimal object to reduce allocation overhead.
 */
export function createCompactRecord(
  guardResult: SchemaGuardResult,
  transformType: TransformType,
  ruleIndex: number,
  originalSize: number,
  transformedSize: number,
  success: boolean
): PayloadTransformCompact {
  return {
    guardResult,
    transformType,
    timestamp: getCurrentTimestamp(),
    ruleIndex: Math.max(-1, Math.min(ruleIndex, 65535)), // 16-bit unsigned integer limit
    originalSize: Math.max(0, originalSize),
    transformedSize: Math.max(0, transformedSize),
    success,
  };
}

/**
 * Estimate byte overhead for a compact record.
 * Useful for memory-aware batching decisions.
 */
export function estimateCompactMemoryUsage(records: number): number {
  return records * COMPACT_RECORD_SIZE;
}
