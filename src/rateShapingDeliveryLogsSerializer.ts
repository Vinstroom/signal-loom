/**
 * Serializes rate shaping delivery log data into a compact JSON format.
 */
export const serializeDeliveryLogs = (deliveryLogs: Array<{
  timestamp: Date;
  endpoint: string;
  payloadSize: number;
  rateScore: number;
  throttleDuration?: number;
}>): string => {
  const serializedLogs = deliveryLogs.map(({ timestamp, endpoint, payloadSize, rateScore, throttleDuration }) => {
    const logTimestamp = timestamp.toISOString();
    const logData = { payloadSize, rateScore };

    if (throttleDuration !== undefined) {
      logData.throttleDuration = throttleDuration;
    }

    return { logTimestamp, endpoint, ...logData };
  });

  return JSON.stringify(serializedLogs);
};

/**
 * Deserializes compact JSON delivery log data back into the original format.
 */
export const deserializeDeliveryLogs = (serializedLogs: string): Array<{
  timestamp: Date;
  endpoint: string;
  payloadSize: number;
  rateScore: number;
  throttleDuration?: number;
}> => {
  const logs = JSON.parse(serializedLogs);

  return logs.map(({ logTimestamp, endpoint, ...logData }) => {
    const timestamp = new Date(logTimestamp);
    const { throttleDuration, ...deserializedLog } = logData;

    return { timestamp, endpoint, ...deserializedLog, throttleDuration };
  });
};
