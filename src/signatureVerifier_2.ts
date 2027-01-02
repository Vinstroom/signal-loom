import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * An enum representing the different states of the retry mechanism.
 */
enum RetryState {
  Initial = 'Initial',
  Retrying = 'Retrying',
  DeadLetter = 'DeadLetter',
}

/**
 * A class that manages the retry state for a given payload.
 */
class RetryManager {
  private state: RetryState = RetryState.Initial;
  private retriesLeft = 3;
  private deadLetterQueue: string[] = [];

  /**
   * Attempts to verify the signature of the payload. If the verification fails and there are retries left, the state
   * transitions to Retrying and the payload is queued for retry. If the verification fails and all retries have been
   * exhausted, the state transitions to DeadLetter and the payload is placed in the dead-letter queue.
   * @param payload - The payload to verify the signature of.
   * @param keyFilePath - The path to the private key file.
   * @param algorithm - The signing algorithm to use, default is 'sha256'.
   * @returns True if the signature is valid, false otherwise.
   */
  public verifySignature(payload: string, keyFilePath: string, algorithm: string = 'sha256'): boolean {
    if (this.state === RetryState.DeadLetter) {
      this.deadLetterQueue.push(payload);
      return false;
    }

    const isSignatureValid = this.verify(payload, keyFilePath, algorithm);

    if (!isSignatureValid && this.retriesLeft > 0) {
      this.state = RetryState.Retrying;
      setTimeout(() => this.verifySignature(payload, keyFilePath, algorithm), 5000);
    } else if (!isSignatureValid) {
      this.state = RetryState.DeadLetter;
      this.deadLetterQueue.push(payload);
    }

    return isSignatureValid;
  }

  /**
   * Attempts to verify the signature of the payload.
   * @param payload - The payload to verify the signature of.
   * @param keyFilePath - The path to the private key file.
   * @param algorithm - The signing algorithm to use, default is 'sha256'.
   * @returns True if the signature is valid, false otherwise.
   */
  private verify(payload: string, keyFilePath: string, algorithm: string): boolean {
    // Code for signature verification remains unchanged
  }

  /**
   * Returns the dead-letter queue for this retry manager.
   */
  public getDeadLetterQueue(): string[] {
    return this.deadLetterQueue;
  }
}

export default RetryManager;
