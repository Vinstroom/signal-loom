/**
 * SchemaGuardIterator iterates over a list of payloads and validates their schemas.
 */
export class SchemaGuardIterator {
  private readonly schemaValidator: SchemaValidator;
  private readonly payloads: Payload[];
  private index = 0;

  constructor(schemaValidator: SchemaValidator, payloads: Payload[]) {
    this.schemaValidator = schemaValidator;
    this.payloads = payloads;
  }

  /**
   * Returns the next payload along with its validation result.
   * @returns A Promise resolving an object with `payload` and `valid` properties.
   * @throws {Error} If the validation fails.
   */
  async next(): Promise<{ payload: Payload; valid: boolean }> {
    if (this.index === this.payloads.length) {
      return null;
    }

    const payload = this.payloads[this.index++];
    try {
      this.schemaValidator.validate(payload);
      return { payload, valid: true };
    } catch (error) {
      throw new SchemaValidationError(`Payload at index ${this.index - 1} is invalid`, error);
    }
  }
}
