/**
 * A module containing helper functions for serializing and deserializing filtering rules.
 * @module
 */

/**
 * Serializes a `FilterRule` object into a JSON-serializable format.
 * @param {FilterRule} filterRule - The `FilterRule` object to serialize.
 * @returns {object} - The serialized `FilterRule`.
 */
export function serializeFilterRule(filterRule: FilterRule): object {
  const { id, name, condition, action, ...rest } = filterRule;
  return {
    id,
    name,
    condition: condition.toString(),
    action: action.toString(),
    ...rest,
  };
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
