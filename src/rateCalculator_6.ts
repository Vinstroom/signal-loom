// src/rateCalculator.ts

/**
 * Calculates and tracks rates for rate shaping and delivery logs.
 */
export class RateCalculator {
  private readonly intervalDuration: number;
  private totalRequests = 0;
  private failedRequests = 0;
  private lastResetTime = 0;

  /**
   * Creates a new rate calculator.
   * @param intervalDuration - The interval at which to track rates in milliseconds.
   */
  constructor(intervalDuration: number) {
    this.intervalDuration = intervalDuration;
  }

  /**
   * Records a request and updates the rate metrics.
   * @param wasSuccessful - Indicates if the request was successful.
   */
  recordRequest(wasSuccessful: boolean) {
    this.totalRequests++;
    if (!wasSuccessful) {
      this.failedRequests++;
    }

    const currentTime = Date.now();
    if (currentTime - this.lastResetTime >= this.intervalDuration) {
      this.reset();
    }
  }

  /**
   * Resets the rate metrics to initial state.
   */
  private reset() {
    this.totalRequests = 0;
    this.failedRequests = 0;
    this.lastResetTime = Date.now();
  }

  /**
   * Calculates the request rate per second.
   * @returns The requests per second.
   */
  getRequestsPerSecond() {
    const secondsPassed = (Date.now() - this.lastResetTime) / 1000;
    return this.totalRequests / secondsPassed;
  }

  /**
   * Calculates the failure rate per second.
   * @returns The failures per second.
   */
  getFailuresPerSecond() {
    const secondsPassed = (Date.now() - this.lastResetTime) / 1000;
    return this.failedRequests / secondsPassed;
  }
}
