/**
 * Calculates the rate of incoming events based on filtering rules, now properly handling rate limits.
 */
export class RateCalculator {
  private filterRule: FilterRule;
  private startTime: number;
  private eventCount = 0;
  private maxRate: number;

  constructor(filterRule: FilterRule, maxRate: number) {
    this.filterRule = filterRule;
    this.maxRate = maxRate;
    this.startTime = Date.now();
  }

  /**
   * Records an event and updates the rate. Prevents delivering events when the shaped rate exceeds maxRate.
   * @param event - The event to record.
   */
  recordEvent(event: Event): void {
    if (!this.hasExceededMaxRate()) {
      if (isFilterMatch(this.filterRule, event)) {
        this.eventCount++;

        const currentTime = Date.now();
        if (currentTime - this.startTime >= 1000) { // Update rate every second.
          this.startTime = currentTime;
          this.calculateRate();
        }
      }
    }
  }

  /**
   * Calculates the rate of events per second.
   * @returns The rate in events per second.
   */
  private calculateRate(): number {
    return this.eventCount / ((Date.now() - this.startTime) / 1000);
  }

  /**
   * Checks if the shaped rate has exceeded the configured maximum.
   * @returns True if the rate has exceeded the maximum, false otherwise.
   */
  private hasExceededMaxRate(): boolean {
    const rate = this.calculateRate();
    return rate > this.maxRate;
  }

  /**
   * Resets the rate calculator.
   */
  reset(): void {
    this.startTime = Date.now();
    this.eventCount = 0;
  }
}
