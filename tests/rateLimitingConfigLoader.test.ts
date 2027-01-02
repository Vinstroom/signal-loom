import { RateLimitingConfigLoader } from '../../src/rateLimitingConfigLoader';

describe('RateLimitingConfigLoader', () => {
  const setEnv = (key: string, value: string) => {
    process.env[key] = value;
  };

  afterEach(() => {
    process.env = {};
  });

  describe('loadRateLimitingConfig', () => {
    it('returns rateLimitingConfig with correct values when environment variables are set', () => {
      setEnv(RateLimitingConfigLoader.RATE_LIMIT_WINDOW_MS, '60000');
      setEnv(RateLimitingConfigLoader.MAX_REQ_PER_WINDOW, '100');

      const config = RateLimitingConfigLoader.loadRateLimitingConfig();

      expect(config).toEqual({
        rateLimitWindowMs: 60000,
        maxReqPerWindow: 100,
      });
    });

    it('throws error when values are not numbers or are zero or negative', () => {
      setEnv(RateLimitingConfigLoader.RATE_LIMIT_WINDOW_MS, '0');
      expect(() => RateLimitingConfigLoader.loadRateLimitingConfig()).toThrow(
        'Invalid rate limiting configuration. Check environment variables.'
      );

      setEnv(RateLimitingConfigLoader.RATE_LIMIT_WINDOW_MS, '-1');
      expect(() => RateLimitingConfigLoader.loadRateLimitingConfig()).toThrow(
        'Invalid rate limiting configuration. Check environment variables.'
      );

      setEnv(RateLimitingConfigLoader.MAX_REQ_PER_WINDOW, '0');
      expect(() => RateLimitingConfigLoader.loadRateLimitingConfig()).toThrow(
        'Invalid rate limiting configuration. Check environment variables.'
      );

      setEnv(RateLimitingConfigLoader.MAX_REQ_PER_WINDOW, 'a');
      expect(() => RateLimitingConfigLoader.loadRateLimitingConfig()).toThrow(
        'Invalid rate limiting configuration. Check environment variables.'
      );
    });
  });

  describe('loadDeliveryLogFormatter', () => {
    it('returns deliveryLogFormatter when environment variable is set to a valid class', () => {
      setEnv(
        RateLimitingConfigLoader.DELIVERY_LOG_FORMATTER,
        'path/to/DeliveryLogFormatterClass'
      );

      const formatter = RateLimitingConfigLoader.loadDeliveryLogFormatter();

      expect(formatter).toBeInstanceOf(require('path/to/DeliveryLogFormatterClass'));
    });

    it('throws error when environment variable is not set or class is not found', () => {
      expect(() => RateLimitingConfigLoader.loadDeliveryLogFormatter()).toThrow(
        'Delivery log formatter not configured. Check environment variables.'
      );

      setEnv(
        RateLimitingConfigLoader.DELIVERY_LOG_FORMATTER,
        'path/to/nonExistentClass'
      );
      expect(() => RateLimitingConfigLoader.loadDeliveryLogFormatter()).toThrow(
        'Delivery log formatter class not found: path/to/nonExistentClass'
      );
    });
  });
});
