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
  onApplyListener(listener: (rule: string) => void): this {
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
   * Load payload transform rules and emit 'load' event.
   * @param rules - The rules to load.
   * @returns this for chaining.
   */
  load(rules: string[]): this {
    this.emit('load');
    return this;
  }

  /**
   * Apply a payload transform rule and emit 'apply' or 'applyError' event.
   * @param rule - The rule to apply.
   * @returns this for chaining.
   */
  apply(rule: string): this {
    try {
      // Assume the rule is valid and apply it here.
      const modifiedPayload = `Transformed: ${rule}`;
      this.emit('apply', modifiedPayload);
    } catch (error) {
      this.emit('applyError', error, rule);
    }

    return this;
  }
}
