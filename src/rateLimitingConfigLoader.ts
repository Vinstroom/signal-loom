// src/rateLimitingConfigLoader.ts

/**
 * Loads rate limiting and delivery log configuration from environment variables.
 */
export class RateLimitingConfigLoader {
  private static RATE_LIMIT_WINDOW_MS = 'RATE_LIMIT_WINDOW_MS';
  private static MAX_REQ_PER_WINDOW = 'MAX_REQ_PER_WINDOW';
  private static DELIVERY_LOG_FORMATTER = 'DELIVERY_LOG_FORMATTER';

  /**
   * Loads and returns the rate limiting configuration.
   */
  public static loadRateLimitingConfig(): RateShapingConfig {
    const rateLimitWindowMs = parseInt(
      process.env[RateLimitingConfigLoader.RATE_LIMIT_WINDOW_MS],
      10
    );
    const maxReqPerWindow = parseInt(
      process.env[RateLimitingConfigLoader.MAX_REQ_PER_WINDOW],
      10
    );

    if (
      Number.isNaN(rateLimitWindowMs) ||
      Number.isNaN(maxReqPerWindow) ||
      rateLimitWindowMs <= 0 ||
      maxReqPerWindow <= 0
    ) {
      throw new Error(
        'Invalid rate limiting configuration. Check environment variables.'
      );
    }

    return { rateLimitWindowMs, maxReqPerWindow };
  }

  /**
   * Loads and returns the delivery log formatter.
   */
  public static loadDeliveryLogFormatter(): DeliveryLogFormatter {
    const formatterClassName = process.env[
      RateLimitingConfigLoader.DELIVERY_LOG_FORMATTER
    ];

    if (!formatterClassName) {
      throw new Error(
        'Delivery log formatter not configured. Check environment variables.'
      );
    }

    const formatterClass = require(formatterClassName);

    if (typeof formatterClass === 'undefined') {
      throw new Error(`Delivery log formatter class not found: ${formatterClassName}`);
    }

    return new formatterClass();
  }
}
