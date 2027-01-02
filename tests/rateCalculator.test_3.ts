import { assert } from 'node:assert/strict';
import { describe, it, beforeEach } from 'node:test';
import { RateCalculator } from '../src/rateCalculator.ts';

describe('RateCalculator', () => {
  let calculator: RateCalculator;

  beforeEach(() => {
    calculator = new RateCalculator();
  });

  it('tracks incoming events and their payload sizes', () => {
    calculator.update(100);
    calculator.update(50);
    assert.strictEqual(calculator.eventCount, 2);
    assert.strictEqual(calculator.byteCount, 150);
  });

  it('calculates events per second', () => {
    calculator.update(100);
    calculator.update(50);
    calculator.update(100);
    assert.approximately(calculator.getEventsPerSecond(), 2, 0.1);
  });

  it('calculates bytes per second', () => {
    calculator.update(100);
    calculator.update(50);
    calculator.update(100);
    assert.approximately(calculator.getBytesPerSecond(), 150, 0.1);
  });

  it('resets counters and timer after 1 second', () => {
    calculator.update(100);
    // Wait for 1 second
    setTimeout(() => {
      assert.strictEqual(calculator.eventCount, 0);
      assert.strictEqual(calculator.byteCount, 0);
      assert.approximately(calculator.getEventsPerSecond(), 0, 0.1);
      assert.approximately(calculator.getBytesPerSecond(), 0, 0.1);
    }, 1000);
  });
});
