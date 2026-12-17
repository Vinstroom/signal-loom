/**
 * Checks if a payload object has a required key and meets the expected type.
 * @param payload - The payload object to check.
 * @param requiredKey - The key that is expected to be present in the payload.
 * @param expectedType - The expected type of the value for the required key.
 * @returns - True if the payload meets the requirements, false otherwise.
 */
function isValidPayload(payload: object, requiredKey: string, expectedType: new (...args: any[]) => any): boolean {
  if (!payload.hasOwnProperty(requiredKey)) {
    return false;
  }

  const value = payload[requiredKey];
  return value !== undefined && value !== null && typeof value === 'object' && value.constructor === expectedType;
}

/**
 * Throws an error if a payload object does not have a required key or if the value for that key is not of the expected type.
 * @param payload - The payload object to check.
 * @param requiredKey - The key that is expected to be present in the payload.
 * @param expectedType - The expected type of the value for the required key.
 * @throws {Error} - Throws an error if the payload does not meet the requirements.
 */
function assertPayloadSchema(payload: object, requiredKey: string, expectedType: new (...args: any[]) => any): void {
  if (!isValidPayload(payload, requiredKey, expectedType)) {
    throw new Error(`Payload missing required key "${requiredKey}" or has incorrect type. Expected "${expectedType.name}", got "${typeof payload[requiredKey]}".`);
  }
}
```
