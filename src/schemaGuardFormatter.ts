/**
 * Formats schema guard results for human-readable output.
 */
class SchemaGuardFormatter {
  /**
   * Formats the given schema guard result.
   *
   * @param result - The schema guard result.
   * @returns A human-readable string representation of the result.
   */
  format(result: {
    path: string;
    errors: string[];
  }): string {
    const errors = result.errors.map((error) => `- ${error}`).join('\n');
    return `Schema guard failed at path "${result.path}":\n${errors}`;
  }
}

export default SchemaGuardFormatter;
