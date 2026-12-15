import { SchemaGuardConfig } from './schemaGuardConfig';
import { SchemaGuardIterator, SchemaGuardStateMachine } from './schemaGuardStateMachine';
import { SchemaValidator } from './schemaValidator';

/** Calculates and logs the rate or throughput of schema guards. */
export class RateCalculatorSchemaGuards {
  /** The current schema guard config. */
  private config: SchemaGuardConfig;

  /** The state machine for schema guards. */
  private stateMachine: SchemaGuardStateMachine;

  /** The schema validator. */
  private schemaValidator: SchemaValidator;

  /** The iterator for schema guards. */
  private iterator: SchemaGuardIterator;

  /** The number of successful schema validations. */
  private successCount = 0;

  /** The number of failed schema validations. */
  private failureCount = 0;

  constructor(
    config: SchemaGuardConfig,
    stateMachine: SchemaGuardStateMachine,
    schemaValidator: SchemaValidator,
    iterator: SchemaGuardIterator,
  ) {
    this.config = config;
    this.stateMachine = stateMachine;
    this.schemaValidator = schemaValidator;
    this.iterator = iterator;
  }

  /** Updates the rate calculator with the next schema guard event. */
  public update(event: any): void {
    try {
      const isValid = this.schemaValidator.validate(event, this.config.schema);
      if (isValid) {
        this.successCount++;
      } else {
        this.failureCount++;
      }
      this.stateMachine.next();
      this.iterator.next();
    } catch (err) {
      console.error('Schema validation error:', err);
      this.failureCount++;
    }
  }

  /** Resets the rate calculator. */
  public reset(): void {
    this.successCount = 0;
    this.failureCount = 0;
  }

  /** Gets the current rate or throughput. */
  public getRate(): number {
    const total = this.successCount + this.failureCount;
    if (total === 0) {
      return 0;
    }
    return (this.successCount / total) * 100;
  }
}
