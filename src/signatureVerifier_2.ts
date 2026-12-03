import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Verifies the signature of a given payload against a private key file.
 * @param payload - The payload to verify the signature of.
 * @param keyFilePath - The path to the private key file.
 * @param algorithm - The signing algorithm to use, default is 'sha256'.
 * @returns True if the signature is valid, false otherwise.
 */
export function verifySignature(payload: string, keyFilePath: string, algorithm: string = 'sha256'): boolean {
  const key = readFileSync(resolve(__dirname, keyFilePath));
  const signature = Buffer.from(payload, 'hex');
  const hmac = createHmac(algorithm, key);
  const digest = hmac.update(payload).digest();

  return cryptographicallyCompare(signature, digest);
}

/**
 * Performs a cryptographic comparison of two buffers.
 * @param a - The first buffer to compare.
 * @param b - The second buffer to compare.
 * @returns True if the buffers are equal, false otherwise.
 */
function cryptographicallyCompare(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }

  return diff === 0;
}
