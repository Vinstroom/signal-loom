import { describe, it, expect } from 'node:test';
import assert from 'node:assert';
import {
  FilterRuleError,
  FilterEvaluationError,
  FilterValidationError,
  FilterFieldError,
  isFilterRuleError,
  toFilterRuleError,
} from '../src/filterRuleErrors';

describe('filterRuleErrors', () => {
  describe('errors', () => {
    it('FilterRuleError', () => {
      const error = new FilterRuleError('test message', 'ruleId');
      expect(error).toBeInstanceOf(FilterRuleError);
      expect(error.message).toBe('test message');
      expect(error.ruleId).toBe('ruleId');
      expect(error.name).toBe('FilterRuleError');
    });

    it('FilterEvaluationError', () => {
      const error = new FilterEvaluationError('test message', 'ruleId');
      expect(error).toBeInstanceOf(FilterEvaluationError);
      expect(error.payloadPath).toBeUndefined();
    });

    it('FilterEvaluationError with payloadPath', () => {
      const error = new FilterEvaluationError('test message', 'ruleId', { payloadPath: 'foo.bar' });
      expect(error.payloadPath).toBe('foo.bar');
    });

    it('FilterValidationError', () => {
      const error = new FilterValidationError('test message', 'ruleId', 'ruleType');
      expect(error).toBeInstanceOf(FilterValidationError);
      expect(error.ruleType).toBe('ruleType');
    });

    it('FilterFieldError', () => {
      const error = new FilterFieldError('test message', 'ruleId', 'fieldName');
      expect(error).toBeInstanceOf(FilterFieldError);
      expect(error.field).toBe('fieldName');
    });
  });

  describe('utility functions', () => {
    it('isFilterRuleError', () => {
      expect(isFilterRuleError(new FilterRuleError('test', 'ruleId'))).toBe(true);
      expect(isFilterRuleError(new Error('not FilterRuleError'))).toBe(false);
    });

    it('toFilterRuleError', () => {
      const error = toFilterRuleError(new Error('unexpected'), 'ruleId');
      expect(error).toBeInstanceOf(FilterRuleError);
      expect(error.message).toBe('Unexpected filter rule error');
      expect(error.ruleId).toBe('ruleId');
    });

    it('toFilterRuleError with cause', () => {
      const cause = new Error('original cause');
      const error = toFilterRuleError(cause, 'ruleId');
      expect(error.cause).toBe(cause);
    });
  });
});
