// src/signatureVerifier.ts

import { Event } from './eventEmitter_2.ts';
import { SignatureError } from './signatureError.ts';

/**
 * SignatureVerifier represents the state and configuration for signature verification.
 */
export class SignatureVerifier {
  private signature?: string;
  private publicKey?: string;
  private error?: SignatureError;
  private verified = false;

  // Constructor and setters are omitted for brevity

  /**
   * Verifies the signature using the provided public key.
   * @param event - The event to verify the signature for.
   * @returns True if the signature is valid, false otherwise.
   */
  public verify(event: Event): boolean {
    // Implement signature verification logic using the provided public key
    // Throw a SignatureError if verification fails
    // Set the verified flag to true if verification succeeds
    // Return the verified flag
  }

  /**
   * Returns the last verified signature.
   * @returns The signature if it was verified, undefined otherwise.
   */
  public getSignature(): string | undefined {
    return this.signature;
  }

  /**
   * Returns the error thrown during the last verification attempt.
   * @returns The error if verification failed, undefined otherwise.
   */
  public getError(): SignatureError | undefined {
    return this.error;
  }

  /**
   * Resets the signature verifier to its initial state.
   */
  public reset(): void {
    this.signature = undefined;
    this.publicKey = undefined;
    this.error = undefined;
    this.verified = false;
  }
}
