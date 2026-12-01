/**
 * Formats delivery logs in a human-readable format.
 */
export const formatDeliveryLogs = (logs: DeliveryLog[]): string => {
  return logs
    .map(log => {
      const { timestamp, topic, event, status } = log;
      return `${timestamp.toISOString()} | ${topic} | ${event.type} | ${status}`;
    })
    .join('\n');
};

/**
 * DeliveryLog shape.
 */
type DeliveryLog = {
  timestamp: Date;
  topic: string;
  event: {
    type: string;
   payload: string;
  };
  status: string;
};
