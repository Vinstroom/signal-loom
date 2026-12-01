import { SignatureOptions, SignatureResult } from './signatureTypes.js';

/**
 * Iterates over a stream of buffered webhook data,
 * validating signatures and yielding { SignatureResult | null }.
 */
export function* signatureVerifier(options: SignatureOptions) {
  let buffer: Buffer;
  let bufferLength = 0;

  while (true) {
    // Read data from the stream
    const chunk = yield;
    if (!chunk) break; // Stream is exhausted

    buffer = (buffer ?? Buffer.alloc(0))?.concat(chunk);
    bufferLength += chunk.length;

    // Validate signature when enough data is buffered
    if (bufferLength >= options.minBufferSize) {
      const sigResult: SignatureResult = isSignatureValid(buffer, options);
      yield sigResult;
    }
  }

  // Yield null to signal stream exhaustion
  yield null;
}
