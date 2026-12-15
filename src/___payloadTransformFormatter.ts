// src/payloadTransformFormatter.ts

/**
 * A formatter for human-readable output of payload transforms.
 * @public
 */
export class PayloadTransformFormatter {
  /**
   * Formats the given payload transform result.
   * @param result - The transform result to format.
   * @returns The formatted string.
   */
  public format(result: { original: string; transformed: string }): string {
    return `Original: ${result.original}\nTransformed: ${result.transformed}`;
  }
}
