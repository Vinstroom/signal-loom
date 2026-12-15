import { DeliveryLog } from './rateShapingThrottle';

/**
 * Formats a delivery log for human-readable output.
 * @param log - The delivery log to format.
 * @returns The formatted delivery log.
 */
export function formatDeliveryLog(log: DeliveryLog): string {
  const { timestamp, type, rateLimit, remaining, resetTime } = log;

  let message = `Rate limit on ${new Date(timestamp).toUTCString()}:`;

  if (type === 'exceeded') {
    message += `\n  Exceeded limit: ${rateLimit} requests.`;
  } else {
    message += `\n  Used ${rateLimit - remaining} out of ${rateLimit} allowed requests.`;
  }

  if (resetTime) {
    message += `\n  Resets in ${resetTime - Date.now()}ms.`;
  }

  return message;
}
