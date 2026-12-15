/**
 * A generator function that manages rate-shaped event emission.
 * Yields events with a delay based on rate shaping rules.
 */
export function* rateShapingIterator<T>(events: AsyncGenerator<T, void>, rateShapingConfig: RateShapingConfig) {
  let currentRateScore = 0;

  while (true) {
    const event = yield* events.next();

    if (!event.done) {
      const eventRateScore = rateShapingConfig.calculateScore(event.value);
      const delay = rateShapingConfig.calculateDelay(currentRateScore, eventRateScore);

      currentRateScore += eventRateScore;

      yield new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
