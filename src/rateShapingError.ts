// src/rateShapingError.ts

/**
 * Custom error type for rate shaping related issues.
 */
export class RateShapingError extends Error {
  /**
   * Constructs a new RateShapingError instance.
   * @param message - The error message.
   * @param cause - The underlying cause of the error, if any.
   */
  constructor(message: string, public readonly cause?: Error) {
    super(message);
    this.name = 'RateShapingError';
  }

  /**
   * Creates a new RateShapingError instance with a specific status code.
   * @param statusCode - The HTTP status code to set.
   * @param message - The error message.
   * @param cause - The underlying cause of the error, if any.
   */
  static withStatusCode(
    statusCode: number,
    message: string,
    cause?: Error,
  ): RateShapingError {
    const error = new RateShapingError(message, cause);
    Object.defineProperty(error, 'statusCode', { value: statusCode });
    return error;
  }
}
