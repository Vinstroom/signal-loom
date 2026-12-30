// src/__signatureSerializer.ts
import { SignatureVerificationResult } from './signatureVerifier_2';

/**
 * Serializes signature verification results for storage or transmission.
 * @param result - The signature verification result to serialize.
 * @returns The serialized signature verification result as a string.
 */
export function serializeSignatureVerificationResult(
  result: SignatureVerificationResult
): string {
  return JSON.stringify(result);
}

/**
 * Deserializes a serialized signature verification result.
 * @param serialized - The serialized signature verification result as a string.
 * @returns The deserialized signature verification result.
 */
export function deserializeSignatureVerificationResult(
  serialized: string
): SignatureVerificationResult {
  return JSON.parse(serialized);
}
