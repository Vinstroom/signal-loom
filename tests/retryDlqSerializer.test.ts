import { test, assert, describe } from 'node:test';
import { RetryDlqSerializer, RetryDlqMessage } from '../../src/retryDlqSerializer.ts';

describe('RetryDlqSerializer', () => {
  describe('serialize', () => {
    it('serializes a retry DLQ message correctly', () => {
      const message: RetryDlqMessage = {
        message: 'Hello, World!',
        headers: { 'Content-Type': 'application/json' },
        timestamp: 1640995200000,
        retryCount: 3,
      };

      const serialized = RetryDlqSerializer.serialize(message);
      assert typeof serialized === 'string';

      const parsed = JSON.parse(serialized) as RetryDlqMessage;
      assert.deepEqual(parsed, message);
    });
  });

  describe('deserialize', () => {
    it('deserializes a retry DLQ message correctly', () => {
      const serialized = JSON.stringify({
        message: 'Hello, World!',
        headers: { 'Content-Type': 'application/json' },
        timestamp: 1640995200000,
        retryCount: 3,
      });

      const message = RetryDlqSerializer.deserialize(serialized);
      assert.deepEqual(message, {
        message: 'Hello, World!',
        headers: { 'Content-Type': 'application/json' },
        timestamp: 1640995200000,
        retryCount: 3,
      });
    });

    it('throws an error if deserialization fails', () => {
      assert.throws(
        () => RetryDlqSerializer.deserialize('Invalid JSON'),
        Error,
        'Deserialization failed'
      );
    });
  });
});
