/**
 * Formats signature verification information for human-readable output.
 */
export class SignatureFormatter {
  /**
   * Formats the given signature verification results.
   * @param results - The signature verification results.
   * @returns The formatted string.
   */
  public format(results: SignatureVerificationResults): string {
    const { isValid, score, details } = results;
    const result = isValid ? 'valid' : 'invalid';
    const scoreStr = `${score.toFixed(2)} (${this.getScoreCategory(score)})`;
    const detailsStr = this.formatDetails(details);

    return `Signature: ${result} (${scoreStr}) - ${detailsStr}`;
  }

  /**
   * Helper function to categorize the signature score.
   * @param score - The signature score.
   * @returns The score category.
   */
  private getScoreCategory(score: number): string {
    if (score < 0.5) {
      return 'low confidence';
    }
    if (score < 0.8) {
      return 'medium confidence';
    }
    return 'high confidence';
  }

  /**
   * Formats the signature details for human-readable output.
   * @param details - The signature details.
   * @returns The formatted string.
   */
  private formatDetails(details: SignatureDetails[]): string {
    if (!details.length) {
      return '';
    }

    const formattedDetails = details.map(
      (detail) => `${detail.type}: ${detail.message}`
    );

    return formattedDetails.join('\n');
  }
}
