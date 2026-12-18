import { assert } from 'node:assert';
import { describe, it } from 'node:test';
import { RateCalculator } from '../src/rateCalculator_4';
import { SchemaGuardConfig } from '../src/schemaGuardConfig';
import { SchemaGuardState } from '../src/schemaGuardStateMachine';

describe('RateCalculator', () => {
  describe('calculateAllowedRatePerSecond', () => {
    it('returns Infinity for no rate limit', () => {
      const config: SchemaGuardConfig = {};
      const calculator = new RateCalculator(config);
      assert.strictEqual(calculator.calculateAllowedRatePerSecond(), Number.POSITIVE_INFINITY);
    });

    it('returns rate limit rate for defined rate limit', () => {
      const config: SchemaGuardConfig = {
        rateLimit: {
          rate: 100,
          windowSize: 1000,
          maxRetries: 0,
        },
      };
      const calculator = new RateCalculator(config);
      assert.strictEqual(calculator.calculateAllowedRatePerSecond(), 100);
    });
  });

  describe('calculateMaxRetries', () => {
    it('returns max retries for recent failed attempts', () => {
      const config: SchemaGuardConfig = {
        rateLimit: {
          rate: 100,
          windowSize: 1000,
          maxRetries: 3,
        },
        exponentialBackoff: undefined,
      };
      const state: SchemaGuardState = {
        attempts: 3,
        firstFailedAttempt: 0,
        lastFailedAttempt: 1,
      };
      const calculator = new RateCalculator(config);
      assert.strictEqual(calculator.calculateMaxRetries(state), 3);
    });

    it('calculates max retries for older failed attempts with exponential backoff', () => {
      const config: SchemaGuardConfig = {
        rateLimit: {
          rate: 100,
          windowSize: 1000,
          maxRetries: 3,
        },
        exponentialBackoff: {
          initialSleep: 1000,
          multiplier: 2,
        },
      };
      const state: SchemaGuardState = {
        attempts: 10,
        firstFailedAttempt: 0,
        lastFailedAttempt: 9000,
      };
      const calculator = new RateCalculator(config);
      assert.strictEqual(calculator.calculateMaxRetries(state), 2);
    });

    it('returns 0 retries for older failed attempts without exponential backoff', () => {
      const config: SchemaGuardConfig = {
        rateLimit: {
          rate: 100,
          windowSize: 1000,
          maxRetries: 3,
        },
        exponentialBackoff: undefined,
      };
      const state: SchemaGuardState = {
        attempts: 10,
        firstFailedAttempt: 0,
        lastFailedAttempt: 10000,
      };
      const calculator = new RateCalculator(config);
      assert.strictEqual(calculator.calculateMaxRetries(state), 0);
    });
  });
});
