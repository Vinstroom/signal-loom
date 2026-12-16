import { EventEmitter } from 'node:events';

/**
 * Event types for rate shaping and delivery logs.
 */
export enum RateShapingEmitterEvents {
  RATE_LIMIT = 'rateLimit',
  DELIVERY_LOG = 'deliveryLog',
}

/**
 * Event emitter for rate shaping and delivery logs.
 */
export class RateShapingEmitter extends EventEmitter {
  /**
   * Emit rate limit event.
   * @param limitExceeded - Whether the rate limit was exceeded.
   * @param remaining - The number of remaining requests.
   * @param resetTime - The time at which the rate limit will be reset.
   */
  emitRateLimitEvent(limitExceeded: boolean, remaining: number, resetTime: number): void {
    this.emit(RateShapingEmitterEvents.RATE_LIMIT, { limitExceeded, remaining, resetTime });
  }

  /**
   * Emit delivery log event.
   * @param event - The event that was delivered.
   * @param deliveryTime - The time at which the event was delivered.
   */
  emitDeliveryLogEvent(event: string, deliveryTime: number): void {
    this.emit(RateShapingEmitterEvents.DELIVERY_LOG, { event, deliveryTime });
  }
}
