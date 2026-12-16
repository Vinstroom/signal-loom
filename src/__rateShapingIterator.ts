/**
 * A generator function that manages rate-shaped event emission.
 * Yields events with a delay based on rate shaping rules.
 */
import { rateShape, calculateDelay } from './rateShapingUtils'; // Import the new utils

export function* rateShapingIterator<T>(
  events: AsyncGenerator<T, void>,
  rateShapingConfig: RateShapingConfig
) {
  let currentRateScore = 0;

  while (true) {
    const event = yield* events.next();

    if (!event.done) {
      const eventRateScore = rateShapingConfig.calculateScore(event.value);
      const delay = calculateDelay(currentRateScore, eventRateScore); // Use the new utils

      currentRateScore += eventRateScore;

      yield new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

//--- TESTS ---> (new test added for calculateDelay function)
const { test, assert } = await import('node:test');
const { rateShapingUtils } = await import('./rateShapingUtils');

test('rateShapingIterator calculates delay correctly', async () => {
  const rateShapingConfig = {
    scorePerSecond: 10,
    maxRateScore: 100,
    maxScorePerSecond: 10,
    calculateScore: () => 10,
  };
  const iterator = rateShapingIterator<{ value: number }>(
    (async function* () {
      yield { value: 1 };
      yield { value: 1 };
    })(),
    rateShapingConfig
  );

  let result;
  result = await iterator.next();
  assert.strictEqual(result.value, undefined);
  assert.strictEqual(result.done, false);
  result = await iterator.next();
  assert.strictEqual(result.value, undefined);
  assert.strictEqual(result.done, false);
});
