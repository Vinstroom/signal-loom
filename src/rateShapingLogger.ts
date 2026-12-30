import { RateShapingDeliveryLog } from './rateShapingDeliveryLogs';

/**
 * Logs rate shaping events.
 *
 * @param {RateShapingDeliveryLog} log - The log event to process.
 */
export function logRateShapingEvent(log: RateShapingDeliveryLog): void {
  const timestamp = new Date(log.timestamp).toISOString();
  const { eventName, rateLimit, remaining, rateResetTime } = log;

  console.log(`[${timestamp}] [RateShaping] Event: ${eventName}, Limit: ${rateLimit}, Remaining: ${remaining}, Reset: ${rateResetTime}`);
}
