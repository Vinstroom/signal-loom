/**
 * Calculates the rate of incoming events based on filtering rules.
 */
export class RateCalculator {
  private filterRule: FilterRule;
  private startTime: number;
  private eventCount = 0;

  constructor(filterRule: FilterRule) {
    this.filterRule = filterRule;
    this.startTime = Date.now();
  }

  /**
   * Records an event and updates the rate.
   * @param event - The event to record.
   */
  recordEvent(event: Event): void {
    if (isFilterMatch(this.filterRule, event)) {
      this.eventCount++;

      const currentTime = Date.now();
      if (currentTime - this.startTime >= 1000) { // Update rate every second.
        this.startTime = currentTime;
        this.calculateRate();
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
   * Resets the rate calculator.
   */
  reset(): void {
    this.startTime = Date.now();
    this.eventCount = 0;
  }
}
