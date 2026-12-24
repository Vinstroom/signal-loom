/**
 * A custom error type specifically for schema guard related issues.
 */
export class SchemaGuardError extends Error {
  constructor(
    /**
     * The message describing the error.
     * @type {string}
     */
    public message: string,
    /**
     * The path within the schema where the error occurred.
     * @type {string}
     */
    public path?: string
  ) {
    super(message);
    this.path = path;
  }

  /**
   * Creates a new SchemaGuardError instance.
   * @param {string} message - The error message.
   * @param {string} [path] - The path within the schema where the error occurred.
   * @returns {SchemaGuardError} - The created error instance.
   */
  static create(message: string, path?: string): SchemaGuardError {
    return new SchemaGuardError(message, path);
  }
}
