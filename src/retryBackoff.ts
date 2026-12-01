// src/retryBackoff.ts

import { EventEmitter } from 'events';

/** Options for backoff strategy. */
type BackoffOptions = {
  maxAttempts?: number;
  initialDelay?: number;
  delayIncrease?: number;
  randomFactor?: number;
  maxDelay?: number;
};

/** Extended EventEmitter with retry and backoff strategy. */
class RetryBackoffEmitter extends EventEmitter {
  private readonly options: Required<BackoffOptions>;
  private state: 'IDLE' | 'RETRYING' | 'FAILED' = 'IDLE';

  private constructor(options: BackoffOptions = {}) {
    super();
    this.options = {
      maxAttempts: 5,
      initialDelay: 1000,
      delayIncrease: 2000,
      randomFactor: 0.5,
      maxDelay: 60000,
      ...options,
    };
  }

  static create(options?: BackoffOptions) {
    return new RetryBackoffEmitter(options);
  }

  private getDelay(): number {
    const { retries, options } = this;
    const baseDelay = options.initialDelay + (retries - 1) * options.delayIncrease;
    const randomDelay = baseDelay * options.randomFactor;
    return Math.min(baseDelay + randomDelay, options.maxDelay);
  }

  private get retries(): number {
    return this.state === 'RETRYING' ? this.options.maxAttempts - this.attemptCount : 0;
  }

  private increaseAttemptCount(): void {
    this.attemptCount++;
  }

  private resetAttemptCount(): void {
    this.attemptCount = 0;
    this.state = 'IDLE';
  }

  /** Emit an event with retry and backoff strategy. */
  public emitWithRetry(event: string, ...args: any[]): Promise<void> {
    if (this.state === 'FAILED') {
      throw new Error('Already failed, cannot retry');
    }

    this.state = 'RETRYING';
    return new Promise((resolve, reject) => {
      this.emit(event, ...args, (err?: Error) => {
        if (err) {
          if (this.retries > 0) {
            this.increaseAttemptCount();
            setTimeout(() => {
              this.emitWithRetry(event, ...args)
                .then(resolve)
                .catch(reject);
            }, this.getDelay());
          } else {
            this.state = 'FAILED';
            reject(err);
          }
        } else {
          resolve();
        }
      });
    });
  }

  /** Reset the state and attempt count. */
  public reset(): void {
    this.resetAttemptCount();
  }
}

export default RetryBackoffEmitter;
