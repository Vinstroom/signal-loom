/**
 * Calculator for tracking and scoring the throughput of payload transforms.
 */
export class RateCalculator {
  private readonly startTime: number;
  private transformsCount = 0;
  private currentTransformStartTime = performance.now();

  constructor() {
    this.startTime = performance.now();
  }

  /**
   * Record the start of a new payload transform.
   */
  startTransform() {
    this.currentTransformStartTime = performance.now();
    ++this.transformsCount;
  }

  /**
   * Record the end of a payload transform and calculate the duration.
   */
  endTransform() {
    const duration = performance.now() - this.currentTransformStartTime;
    this.currentTransformStartTime = 0;

    return duration;
  }

  /**
   * Get the total number of payload transforms processed.
   */
  getTransformsCount() {
    return this.transformsCount;
  }

  /**
   * Get the total elapsed time since the calculator was instantiated.
   */
  getTotalElapsedTime() {
    return performance.now() - this.startTime;
  }

  /**
   * Calculate the current throughput in transforms per second.
   */
  getCurrentThroughput() {
    if (this.transformsCount === 0) {
      return 0;
    }

    const totalElapsedTime = this.getTotalElapsedTime();
    return this.transformsCount / (totalElapsedTime / 1000);
  }
}
