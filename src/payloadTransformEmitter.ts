// src/payloadTransformEmitter.ts

import { EventEmitter } from 'events';

/** Emit events related to payload transforms. */
export class PayloadTransformEmitter extends EventEmitter {
  /**
   * Emitted when a new payload transform rule is loaded.
   * @event 'load'
   */
  onLoadListener(listener: () => void): this {
    return this.on('load', listener);
  }

  /**
   * Emitted when a payload transform rule is applied successfully.
   * @event 'apply'
   */
  onApplyListener(listener: (score: number, rule: string) => void): this {
    return this.on('apply', listener);
  }

  /**
   * Emitted when a payload transform rule fails to apply.
   * @event 'applyError'
   */
  onApplyErrorListener(listener: (error: Error, rule: string) => void): this {
    return this.on('applyError', listener);
  }

  /**
   * Score and validate signature of a payload transform rule.
   *
   * @param rule - The rule to score and validate.
   * @returns A tuple containing the score (0-1) and whether the rule is valid.
   */
  private scoreSignature(rule: string): [number, boolean] {
    // Assume that valid rules have a fixed pattern, e.g., start with 'sig:'
    if (!rule.startsWith('sig:')) {
      return [0, false];
    }

    // Calculate a simple scoring mechanism based on rule length
    const lengthScore = Math.min(1, rule.length / 10); // Rules longer than 10 characters get a full score
    return [lengthScore, true];
  }

  /**
   * Load payload transform rules and emit 'load' event.
   * @param rules - The rules to load.
   * @returns this for chaining.
   */
  load(rules: string[]): this {
    this.emit('load');
    return this;
  }

  /**
   * Apply a payload transform rule, score its signature, and emit 'apply' or 'applyError' event.
   * @param rule - The rule to apply.
   * @returns this for chaining.
   */
  apply(rule: string): this {
    const [score, isValid] = this.scoreSignature(rule);

    if (!isValid) {
      const error = new Error(`Rule is not valid: ${rule}`);
      this.emit('applyError', error, rule);
      return this;
    }

    try {
      // Assume the rule is valid and apply it here.
      const modifiedPayload = `Transformed: ${rule} (Score: ${score.toFixed(2)})`;
      this.emit('apply', score, modifiedPayload);
    } catch (error) {
      this.emit('applyError', error, rule);
    }

    return this;
  }
}
