import { strictEqual, deepStrictEqual } from 'node:assert';
import { describe, it } from 'node:test';

/**
 * A compact data structure representing a filtering rule.
 * A rule matches if the condition evaluates to true on the payload.
 */
export interface FilterRule {
  /** Unique identifier for the rule */
  id: string;
  /** Field path to evaluate, e.g. "event.type" */
  field: string;
  /** Operator for comparison */
  op: 'eq' | 'neq' | 'exists' | 'not_exists' | 'starts_with' | 'ends_with' | 'contains';
  /** Value to compare against (optional for exists/not_exists) */
  value?: string;
}

/**
 * Normalizes a string for consistent matching in rate shaping and delivery logs.
 * Trims whitespace, converts to lowercase, collapses multiple spaces.
 */
export function normalizeString(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Decorator to memoize function results based on input arguments.
 */
function memoize<T extends (...args: unknown[]) => unknown>(fn: T): T {
  const cache = new Map<string, Map<string, unknown>>();
  return ((...args: unknown[]) => {
    const cacheKey = args.map(arg => JSON.stringify(arg)).join(',');
    if (!cache.has(cacheKey)) {
      cache.set(cacheKey, new Map());
    }
    const resultCache = cache.get(cacheKey)!;
    if (resultCache.has(fn.name)) {
      return resultCache.get(fn.name);
    }
    const result = fn(...args);
    resultCache.set(fn.name, result);
    return result;
  }) as T;
}

/**
 * Serializes a FilterRule object to a JSON-stringifiable object.
 */
export function serializeFilterRule(rule: FilterRule): Record<string, unknown> {
  const { id, field, op, value } = rule;
  return { id, field, op, value: value?.toString() };
}

/**
 * Deserializes a JSON-stringifiable object to a FilterRule.
 */
export function deserializeFilterRule(obj: Record<string, unknown>): FilterRule {
  const { id, field, op, value } = obj;
  return {
    id: typeof id === 'string' ? id : '',
    field: typeof field === 'string' ? field : '',
    op: typeof op === 'string' && ['eq', 'neq', 'exists', 'not_exists', 'starts_with', 'ends_with', 'contains'].includes(op) ? op as FilterRule['op'] : 'eq',
    value: value ? (typeof value === 'string' ? value : undefined) : undefined
  };
}

/**
 * Evaluates a filter rule against a payload object.
 * Returns true if the rule matches, false otherwise.
 */
export function evaluateFilterRule(rule: FilterRule, payload: Record<string, unknown>): boolean {
  const fieldValue = getFieldValue(payload, rule.field);

  switch (rule.op) {
    case 'eq':
      return fieldValue === rule.value;
    case 'neq':
      return fieldValue !== rule.value;
    case 'exists':
      return fieldValue !== undefined && fieldValue !== null;
    case 'not_exists':
      return fieldValue === undefined || fieldValue === null;
    case 'starts_with':
    case 'ends_with':
    case 'contains':
      if (typeof fieldValue !== 'string' || rule.value === undefined) return false;
      const normalizedField = normalizeString(fieldValue);
      const normalizedValue = normalizeString(rule.value);
      switch (rule.op) {
        case 'starts_with':
          return normalizedField.startsWith(normalizedValue);
        case 'ends_with':
          return normalizedField.endsWith(normalizedValue);
        case 'contains':
          return normalizedField.includes(normalizedValue);
        default:
          return false;
      }
    default:
      return false;
  }
}

/**
 * Retrieves a nested field value from an object using dot notation.
 */
function getFieldValue(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

/**
 * Tests
 */
describe('normalizeString', () => {
  it('should trim whitespace', () => {
    strictEqual(normalizeString('  hello  '), 'hello');
  });

  it('should convert to lowercase', () => {
    strictEqual(normalizeString('Hello World'), 'hello world');
  });

  it('should collapse multiple spaces', () => {
    strictEqual(normalizeString('hello   world'), 'hello world');
  });

  it('should handle empty string', () => {
    strictEqual(normalizeString(''), '');
  });
});

describe('evaluateFilterRule', () => {
  it('should handle null/undefined in exists/not_exists', () => {
    const rule: FilterRule = { id: '1', field: 'name', op: 'exists' };
    strictEqual(evaluateFilterRule(rule, { name: null }), false);
    strictEqual(evaluateFilterRule(rule, { name: undefined }), false);
    strictEqual(evaluateFilterRule(rule, { name: 'hello' }), true);
  });

  it('should normalize strings for starts_with', () => {
    const rule: FilterRule = { id: '1', field: 'name', op: 'starts_with', value: 'hello' };
    strictEqual(evaluateFilterRule(rule, { name: '  Hello World  ' }), true);
  });
});

describe('deserializeFilterRule', () => {
  it('should handle missing id and field', () => {
    const result = deserializeFilterRule({ id: undefined, field: undefined, op: 'eq' });
    strictEqual(result.id, '');
    strictEqual(result.field, '');
  });

  it('should default to eq for invalid op', () => {
    const result = deserializeFilterRule({ id: '1', field: 'x', op: 'invalid' });
    strictEqual(result.op, 'eq');
  });
});
