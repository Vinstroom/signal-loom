import { describe, it } from 'node:test';
import assert from 'node:assert';
import { mockSignatureConfig } from './signatureConfigLoader.test.utils';
import { SignatureVerifier } from './signatureVerifier';

describe('SignatureVerifier', () => {
  describe('verify', () => {
    it('should return true for valid signature', async () => {
      const signatureVerifier = new SignatureVerifier(mockSignatureConfig());
      const isValid = await signatureVerifier.verify('valid-signature', 'payload');
      assert.strictEqual(isValid, true);
    });

    it('should return false for invalid signature', async () => {
      const signatureVerifier = new SignatureVerifier(mockSignatureConfig());
      const isValid = await signatureVerifier.verify('invalid-signature', 'payload');
      assert.strictEqual(isValid, false);
    });
  });
});
