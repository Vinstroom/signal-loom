// src/rateShapingStats.ts

import { Event } from './event.model.js';

/**
 * Custom error type for statistics calculation.
 */
class RateShapingStatsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateShapingStatsError';
  }
}

/**
 * Calculates and provides statistics related to rate shaping and delivery logs.
 */
export class RateShapingStats {
  private _totalEvents = 0;
  private _successfulEvents = 0;
  private _retryEvents = 0;
  private _failedEvents = 0;

  /**
   * Records an event.
   * @param event The event to record.
   * @throws {RateShapingStatsError} If the event has already been recorded.
   */
  recordEvent(event: Event) {
    const eventId = event.id.toString();

    if (this._totalEvents.has(eventId)) {
      throw new RateShapingStatsError(`Event with ID ${eventId} has already been recorded.`);
    }

    this._totalEvents.add(eventId);
    if (event.succeeded) {
      this._successfulEvents++;
    } else if (event.retry) {
      this._retryEvents++;
    } else {
      this._failedEvents++;
    }
  }

  /**
   * Gets the total number of events recorded.
   */
  get totalEvents(): number {
    return this._totalEvents.size;
  }

  /**
   * Gets the number of successfully delivered events.
   */
  get successfulEvents(): number {
    return this._successfulEvents;
  }

  /**
   * Gets the number of retried events.
   */
  get retryEvents(): number {
    return this._retryEvents;
  }

  /**
   * Gets the number of failed events.
   */
  get failedEvents(): number {
    return this._failedEvents;
  }
}
