import { EventEmitter } from 'events';
import { SignableEvent } from './index';
import { SignatureError, SignatureScoring } from './signature';
import { RetryConfig, DeadLetterQueue } from './retry';

type SignatureState = 'unauthorized' | 'valid' | 'invalid';

export class SignatureStateMachine extends EventEmitter {
  private state: SignatureState = 'unauthorized';
  private signature?: string;
  private retryConfig: RetryConfig;
  private deadLetterQueue: DeadLetterQueue;

  constructor(config: RetryConfig, deadLetterQueue: DeadLetterQueue) {
    super();
    this.retryConfig = config;
    this.deadLetterQueue = deadLetterQueue;
  }

  public setSignature(signature: string): void {
    this.signature = signature;
    this.emit('stateChanged', this.state);
  }

  public async verifySignature(event: SignableEvent): Promise<void> {
    if (this.signature === undefined) {
      this.state = 'unauthorized';
      this.emit('signatureVerified', new SignatureError('Signature not set'));
      return;
    }

    let attempt = 0;
    while (attempt < this.retryConfig.maxRetries) {
      const score = await this.verifySignatureAttempt(event, attempt);

      if (score === SignatureScoring.VALID) {
        this.state = 'valid';
        break;
      }

      if (attempt === this.retryConfig.maxRetries) {
        this.handleMaxRetries(event);
      }

      attempt++;
      await this.retryConfig.backoff(attempt);
    }

    this.emit('signatureVerified', new SignatureError(null, this.state, score));
  }

  private async verifySignatureAttempt(event: SignableEvent, attempt: number): Promise<SignatureScoring> {
    // async version of the score calculation to simulate network or processing delay
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 1000));
    return SignatureScoring.calculate(event.payload, this.signature);
  }

  private handleMaxRetries(event: SignableEvent): void {
    this.state = 'invalid';
    this.deadLetterQueue.add(event);
    this.emit('maxRetriesReached', event);
  }
}
