// src/schemaGuardEmitter.ts

/**
 * Event emitter for schema guards.
 * Emits events when schema validation passes, fails, or is skipped.
 */
import { EventEmitter } from 'node:events';
import { SchemaGuardResult } from './schemaGuard';

export type SchemaGuardEvent =
  | { type: 'schema-valid' }
  | { type: 'schema-invalid', message: string }
  | { type: 'schema-skipped' };

/**
 * The event emitter for schema guards.
 */
export class SchemaGuardEmitter extends EventEmitter {
  /**
   * Emit events based on schema validation result.
   * @param result - The result of schema validation.
   */
  emitBasedOnSchemaGuardResult(result: SchemaGuardResult): void {
    switch (result.type) {
      case 'valid':
        this.emit('schema-valid');
        break;
      case 'invalid':
        this.emit('schema-invalid', result.message);
        break;
      case 'skipped':
        this.emit('schema-skipped');
        break;
    }
  }
}
