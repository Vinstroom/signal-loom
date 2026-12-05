import { format, ISO_8601_FULL } from 'date-fns-tz';

/**
 * Extracts and enhances the dead-letter queue message for logging or external processing.
 *
 * @param dlqMessage - The dead-letter queue message to process.
 * @param timestampFormat - The date format for the timestamp (default: ISO 8601 with timezone).
 * @returns The processed dead-letter queue message.
 */
export const processDlqMessage = (
  dlqMessage: { topic: string; message: string; timestamp: Date },
  timestampFormat: string = ISO_8601_FULL
) => {
  const { topic, message, timestamp } = dlqMessage;

  // Ensure timestamp is valid, if not, use current UTC timestamp
  const timestampToUse = timestamp instanceof Date && !isNaN(timestamp.getTime()) ? timestamp : new Date();

  return {
    topic,
    message,
    timestamp: timestampToUse.toISOString(),
    formattedTimestamp: format(timestampToUse, timestampFormat),
  };
};
