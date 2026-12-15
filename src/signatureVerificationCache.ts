// src/signatureVerificationCache.ts

import { SigningOptions } from './signatureScoring';
import { Cache } from './cache';

/**
 * A cache for signature verification results.
 */
export class SignatureVerificationCache {
  private cache = new Cache<string, { signature: string; options: SigningOptions }>('5 minutes');

  /**
   * Stores a signature and its options in the cache.
   *
   * @param signature - The signature to store.
   * @param options - The signing options used to generate the signature.
   */
  public store(signature: string, options: SigningOptions): void {
    this.cache.set(signature, { signature, options });
  }

  /**
   * Retrieves a signature and its options from the cache, if available.
   *
   * @param signature - The signature to retrieve.
   * @returns The signature and its options, or undefined if not found.
   */
  public retrieve(signature: string): { signature: string; options: SigningOptions } | undefined {
    return this.cache.get(signature);
  }
}
