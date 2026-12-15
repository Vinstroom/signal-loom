/**
 * Serializes RetryDeadLetterQueue events into a format suitable for storage or further processing.
 */
export const serializeRetryDlqEvent = (
  event: RetryDeadLetterQueue.Event,
): string => {
  // Legacy serialization format: <timestamp>|<topic>|<retry_count>|<error_type>|<error_message>
  return `${event.timestamp}|${event.topic}|${event.retryCount}|${event.error.type}|${event.error.message}`;
};

/**
 * Deserializes a string into a RetryDeadLetterQueue event.
 * @param serializedEvent The serialized event string.
 * @returns The deserialized event.
 */
export const deserializeRetryDlqEvent = (
  serializedEvent: string,
): RetryDeadLetterQueue.Event => {
  const [timestamp, topic, retryCount, errorType, errorMessage] = serializedEvent.split('|');
  return {
    timestamp: new Date(timestamp),
    topic,
    retryCount: parseInt(retryCount, 10),
    error: {
      type: errorType,
      message: errorMessage,
    },
  };
};
