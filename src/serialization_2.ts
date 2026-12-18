/**
 * A module containing helper functions for serializing and deserializing filtering rules.
 * @module
 */

type CachedFunction<T, U> = {
  cache: Map<T, U>;
  maxAge: number;
  fn: (args: T) => U;
  memoize: (args: T) => U;
};

/**
 * Caches a function's results for a given duration.
 * @param fn - The function to cache.
 * @param maxAge - The maximum age of the cached results in milliseconds.
 * @returns A memoized version of the given function.
 */
function createCachedFunction<T, U>(fn: (args: T) => U, maxAge: number): CachedFunction<T, U> {
  const cache = new Map<T, U>();

  function memoize(args: T): U {
    if (!cache.has(args)) {
      const result = fn(args);
      cache.set(args, result);
    }

    const now = Date.now();
    const cached = cache.get(args);
    if (cached && now > (cache.get(args)[1] as number + maxAge)) {
      cache.delete(args);
      return memoize(args);
    }

    return cache.get(args)[0];
  }

  return { cache, maxAge, fn, memoize };
}

/**
 * Serializes a `FilterRule` object into a JSON-serializable format.
 * @param {FilterRule} filterRule - The `FilterRule` object to serialize.
 * @returns {object} - The serialized `FilterRule`.
 */
const cachedSerializeFilterRule: CachedFunction<FilterRule, object> = createCachedFunction((
  filterRule: FilterRule
): object => {
  const { id, name, condition, action, ...rest } = filterRule;
  return {
    id,
    name,
    condition: condition.toString(),
    action: action.toString(),
    ...rest,
  };
}, 60 * 1000); // Cache for 1 minute

export function serializeFilterRule(filterRule: FilterRule): object {
  return cachedSerializeFilterRule.memoize(filterRule);
}

/**
 * Deserializes a JSON-serializable object into a `FilterRule` object.
 * @param {object} serialized - The JSON-serializable object to deserialize.
 * @returns {FilterRule} - The deserialized `FilterRule`.
 * @throws {FilterRuleError} - If deserialization fails.
 */
export function deserializeFilterRule(serialized: object): FilterRule {
  const { id, name, condition, action, ...rest } = serialized;
  if (typeof id !== 'string' || typeof name !== 'string' || typeof condition !== 'string' || typeof action !== 'string') {
    throw new FilterRuleError('Invalid serialization format');
  }
  try {
    const conditionFn = new Function('payload', 'event', `return ${condition};`);
    const actionFn = new Function('payload', 'event', `return ${action};`);
    return { id, name, condition: conditionFn, action: actionFn, ...rest };
  } catch (error) {
    throw new FilterRuleError('Invalid condition or action function');
  }
}
