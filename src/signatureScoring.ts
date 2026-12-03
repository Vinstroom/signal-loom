import { normalizeString, isSignatureValid } from './helpers.js';

/**
 * Calculates a scoring value for a given signature with exponential backoff for invalid signatures.
 * The scoring value is a number between 0 and 100, where 100 indicates a perfect match.
 *
 * @param signature - The signature to score.
 * @param expectedSignature - The expected signature.
 * @param maxAttempts - The maximum number of attempts to validate the signature.
 * @param delayMs - The initial delay in milliseconds between retries.
 * @param mult - The multiplier for the delay between subsequent retries.
 * @returns The scoring value or -1 if the signature is invalid after maxAttempts.
 */
export async function calculateSignatureScoreWithBackoff(
  signature: string,
  expectedSignature: string,
  maxAttempts: number = 3,
  delayMs: number = 100,
  mult: number = 2,
): Promise<number> {
  let attempt = 1;
  while (attempt <= maxAttempts) {
    const similarityRatio = signature.length > 0 && expectedSignature.length > 0
      ? Math.max(
        normalizedSignatureSimilarity(signature, expectedSignature),
        normalizedSignatureSimilarity(expectedSignature, signature),
      )
      : 0;

    const score = similarityRatio * 50 + (isSignatureValid(signature, expectedSignature) ? 50 : 0);

    if (score >= 100 || similarityRatio === 0) {
      return Math.min(Math.round(score), 100);
    }

    await new Promise((resolve) => setTimeout(resolve, Math.min(Math.pow(mult, attempt - 1) * delayMs, 5000)));

    attempt++;
  }

  return -1;
}

/**
 * Calculates the similarity ratio between two normalized signatures.
 *
 * @param s1 - The first normalized signature.
 * @param s2 - The second normalized signature.
 * @returns The similarity ratio.
 */
function normalizedSignatureSimilarity(s1: string, s2: string): number {
  return normalizeString(s1).length / normalizeString(s2).length;
}

// ... other functions and module exports ...

describe('calculateSignatureScoreWithBackoff', () => {
  test('returns 100 for identical signatures', () => {
    expect(calculateSignatureScoreWithBackoff('expected', 'expected')).resolves.toBe(100);
  });

  test('returns -1 for invalid signatures after maxAttempts', async () => {
    expect(calculateSignatureScoreWithBackoff('invalid', 'expected')).resolves.toBe(-1);
  });

  test('returns a value between 0 and 100 for similar signatures', async () => {
    expect(calculateSignatureScoreWithBackoff('expectedSignature', 'expctedSign')).resolves.toBeGreaterThan(0);
    expect(calculateSignatureScoreWithBackoff('expectedSignature', 'expctedSign')).resolves.toBeLessThan(100);
  });

  test('is optimized for performance', async () => {
    const start = performance.now();
    const score = await calculateSignatureScoreWithBackoff('expectedSignature'.repeat(1000), 'expctedSign'.repeat(1000));
    const end = performance.now();
    expect(end - start).toBeLessThan(10); // Adjust the expected time as needed.
  });
});
