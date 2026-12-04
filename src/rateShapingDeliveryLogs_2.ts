/**
 * Represents an error related to rate shaping delivery logs.
 */
export class RateShapingDeliveryLogsError extends Error {
  /**
   * Creates an instance of RateShapingDeliveryLogsError.
   *
   * @param message - The error message.
   * @param rateType - The type of rate limit (e.g., "per-minute", "per-hour").
   * @param logs - The delivery logs that caused the error.
   */
  constructor(message: string, public readonly rateType: string, public readonly logs: string[]) {
    super(message);
    this.name = 'RateShapingDeliveryLogsError';
  }
}

/**
 * Helps create error instances with predefined messages.
 */
export const rateShapingDeliveryLogsError = {
  /**
   * Creates an instance of RateShapingDeliveryLogsError with a message indicating that no logs were found.
   *
   * @param rateType - The type of rate limit (e.g., "per-minute", "per-hour").
   * @param logs - The delivery logs that were expected to be found.
   */
  noLogsFound(rateType: string, logs: string[]): RateShapingDeliveryLogsError {
    return new RateShapingDeliveryLogsError(`No delivery logs found for ${rateType} rate shaping: ${logs.join(', ')}`, rateType, logs);
  },

  /**
   * Creates an instance of RateShapingDeliveryLogsError with a message indicating that the maximum number of logs was exceeded.
   *
   * @param rateType - The type of rate limit (e.g., "per-minute", "per-hour").
   * @param logs - The delivery logs that caused the limit to be exceeded.
   * @param limit - The maximum number of logs allowed.
   */
  maxLogsExceeded(rateType: string, logs: string[], limit: number): RateShapingDeliveryLogsError {
    return new RateShapingDeliveryLogsError(`Maximum number of delivery logs exceeded for ${rateType} rate shaping: ${logs.join(', ')}. Limit: ${limit}`, rateType, logs);
  },
};
