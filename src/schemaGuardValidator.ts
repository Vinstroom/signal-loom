/**
 * Validates incoming webhook payloads against the configured schema guards.
 *
 * @param payload - The incoming webhook payload.
 * @param schemaGuards - The configured schema guards.
 * @param schemaGuardParser - The schema guard parser.
 * @returns {Promise<{ valid: boolean, errors: string[] }>} - A promise that resolves to an object containing the validation result.
 */
async function validateSchemaGuards(
  payload: object,
  schemaGuards: string[],
  schemaGuardParser: (path: string) => string[]
): Promise<{ valid: boolean; errors: string[] }> {
  const errors: string[] = [];

  for (const schemaGuard of schemaGuards) {
    const paths = schemaGuardParser(schemaGuard);

    for (const path of paths) {
      try {
        const value = getPayloadValue(payload, path);
        if (value === undefined || value === null) {
          throw new Error(` Missing required property: ${path}`);
        }
      } catch (error) {
        errors.push(`Invalid schema guard: ${schemaGuard} - ${error.message}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Recursively retrieves the value of a given path in the payload object.
 *
 * @param payload - The payload object.
 * @param path - The path to the desired value.
 * @returns {*} - The value at the given path, or undefined if the path is invalid.
 */
function getPayloadValue(payload: object, path: string): any {
  return path
    .split('.')
    .reduce((o, p) => (o?.[p] ?? undefined), payload);
}

export { validateSchemaGuards };
