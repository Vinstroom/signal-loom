import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Event } from '../src/eventEmitter';
import { RateCalculator } from '../src/rateCalculator_5';

describe('RateCalculator', () => {
  it('should calculate rate correctly', () => {
    const calculator = new RateCalculator();

    const event1: Event = { timestamp: 1651689600000 };
    const event2: Event = { timestamp: 1651689610000 };
    const event3: Event = { timestamp: 1651689620000 };

    calculator.reset(event1);
    assert.deepEqual(calculator.update(event1), { rate: 0, lastRate: 0 });
    assert.deepEqual(calculator.update(event2), { rate: 10, lastRate: 10 });
    assert.deepEqual(calculator.update(event3), { rate: 20, lastRate: 20 });
  });

  it('should handle multiple events correctly', () => {
    const calculator = new RateCalculator();

    const events = Array.from({ length: 10 }, (_, i) => ({ timestamp: 1651689600000 + (i * 100000) } as Event));

    calculator.reset(events[0]);
    events.slice(1).forEach(event => {
      const stats = calculator.update(event);
      assert.strictEqual(stats.rate, (events.indexOf(event) + 1) * 10);
      assert.strictEqual(stats.lastRate, 10);
    });
  });
});
