import { isSignatureValid, SignatureVerificationResult } from './isSignatureValid';

/**
 * SignatureVerificationStats tracks the statistics of signature verification.
 */
export class SignatureVerificationStats {
  private _countTotal = 0;
  private _countValid = 0;
  private _countInvalid = 0;

  /**
   * Update the statistics with the result of the signature verification.
   * @param result - The result of the signature verification.
   */
  public update(result: SignatureVerificationResult): void {
    if (!Object.values(SignatureVerificationResult).includes(result)) {
      throw new Error(`Invalid signature verification result: ${result}`);
    }

    this._countTotal++;
    this._countValid += result === SignatureVerificationResult.Valid ? 1 : 0;
    this._countInvalid += result === SignatureVerificationResult.Invalid ? 1 : 0;
  }

  // ... rest of the class remains the same
}
