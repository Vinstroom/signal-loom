/**
 * Base StateMachine class for shared functionality.
 */
abstract class StateMachine {
  protected abstract initialState: string;
  protected abstract transitions: Record<string, string[]>;
  protected currentState: string;

  constructor() {
    this.currentState = this.initialState;
  }

  /**
   * Transitions the state machine to the next state.
   * @throws {Error} If the transition is invalid.
   */
  nextState(): void {
    const allowedNextStates = this.transitions[this.currentState];
    if (!allowedNextStates.includes(this.currentState)) {
      throw new Error(`Invalid transition from state "${this.currentState}"`);
    }

    this.currentState = allowedNextStates.find((state) => state !== this.currentState);
  }
}

/**
 * Base Iterator class for shared functionality.
 */
abstract class Iterator {
  protected abstract dataSource: any[];
  protected index = 0;

  abstract next(): Promise<any>;
}

/**
 * SchemaGuardStateMachine extends the base StateMachine for schema guard specific logic.
 */
class SchemaGuardStateMachine extends StateMachine {
  protected initialState = 'idle';
  protected transitions = {
    idle: ['active'],
    active: ['completed'],
  };
}

/**
 * SchemaGuardIterator extends the base Iterator for schema guard specific logic.
 */
class SchemaGuardIterator extends Iterator {
  private readonly schemaValidator: SchemaValidator;

  constructor(schemaValidator: SchemaValidator, private readonly payloads: Payload[]) {
    super();
    this.schemaValidator = schemaValidator;
  }

  async next(): Promise<{ payload: Payload; valid: boolean }> {
    if (this.index === this.payloads.length) {
      return null;
    }

    const payload = this.payloads[this.index++];
    try {
      this.schemaValidator.validate(payload);
      return { payload, valid: true };
    } catch (error) {
      throw new SchemaValidationError(`Payload at index ${this.index - 1} is invalid`, error);
    }
  }
}
