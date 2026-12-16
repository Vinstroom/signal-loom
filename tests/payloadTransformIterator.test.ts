import { strict as assert } from 'node:assert';
import { payloadTransformIterator, composePayloadTransforms, collectPayloadTransforms } from '../src/payloadTransformIterator.js';

describe('payloadTransformIterator', () => {
  it('should apply transforms and yield intermediate states', () => {
    const transforms = [(x: number) => x * 2, (x: number) => x + 3];
    const iter = payloadTransformIterator(5, transforms);

    assert.deepStrictEqual([...iter], [10, 13]);
  });

  it('should stop early if transform returns undefined', () => {
    const transforms = [(x: number) => x * 2, (x: number) => x === 4 ? undefined : x + 3];
    const iter = payloadTransformIterator(5, transforms);

    assert.deepStrictEqual([...iter], [10]);
  });

  it('should compose transforms into a single function', () => {
    const composed = composePayloadTransforms((x: number) => x * 2, (x: number) => x + 3);

    assert.strictEqual(composed(5), 16);
    assert.strictEqual(composed(undefined), undefined);
  });

  it('should collect all intermediate states', () => {
    const transforms = [(x: number) => x * 2, (x: number) => x + 3];
    const states = collectPayloadTransforms(5, transforms);

    assert.deepStrictEqual(states, [5, 10, 13]);
  });

  it('should stop collecting states if transform returns undefined', () => {
    const transforms = [(x: number) => x * 2, (x: number) => x === 4 ? undefined : x + 3];
    const states = collectPayloadTransforms(5, transforms);

    assert.deepStrictEqual(states, [5, 10]);
  });
});
