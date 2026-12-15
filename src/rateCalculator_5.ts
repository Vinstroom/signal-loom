import { Event } from './eventEmitter';

/**
 * Calculates and provides information about the rate of events.
 */
export class RateCalculator {
  private eventCount = 0;
  private startTime: number;
  private lastEventTime: number;

  /**
   * Resets the calculator and starts tracking events from the given event.
   * @param event The first event to track.
   */
  reset(event: Event): void {
    this.eventCount = 0;
    this.startTime = event.timestamp;
    this.lastEventTime = event.timestamp;
  }

  /**
   * Updates the calculator with the given event and returns rate statistics.
   * @param event The latest event.
   * @returns The current rate statistics.
   */
  update(event: Event): { rate: number; lastRate: number } {
    this.eventCount++;
    this.lastEventTime = event.timestamp;

    const timeSinceStart = event.timestamp - this.startTime;
    const timeSinceLastEvent = event.timestamp - this.lastEventTime;
    const rate = this.eventCount / (timeSinceStart / 1000);
    const lastRate = this.eventCount / (timeSinceLastEvent / 1000);

    return { rate, lastRate };
  }
}
