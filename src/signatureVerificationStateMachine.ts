/**
 * States for the signature verification state machine.
 *
 * @export
 * @enum {string}
 */
export const SIGNATURE_VERIFICATION_STATES = {
  UNVERIFIED: 'UNVERIFIED',
  VERIFIED: 'VERIFIED',
  INVALID: 'INVALID',
  ERROR: 'ERROR',
};

/**
 * Transitions for the signature verification state machine.
 *
 * @export
 * @enum {string}
 */
export const SIGNATURE_VERIFICATION_TRANSITIONS = {
  VERIFY_SUCCESS: 'VERIFY_SUCCESS',
  VERIFY_FAILURE: 'VERIFY_FAILURE',
  VERIFY_ERROR: 'VERIFY_ERROR',
};

/**
 * Signature verification state machine.
 *
 * @export
 * @class SignatureVerificationStateMachine
 */
export class SignatureVerificationStateMachine {
  private state: string;
  private events: string[];

  constructor() {
    this.state = SIGNATURE_VERIFICATION_STATES.UNVERIFIED;
    this.events = [];
  }

  /**
   * Handle signature verification transition.
   *
   * @param {string} transition - The transition to handle.
   * @param {string} event - The event data.
   * @returns {string} - The new state.
   */
  handleTransition(transition: string, event?: string): string {
    switch (this.state) {
      case SIGNATURE_VERIFICATION_STATES.UNVERIFIED:
        switch (transition) {
          case SIGNATURE_VERIFICATION_TRANSITIONS.VERIFY_SUCCESS:
            this.events.push(event);
            return SIGNATURE_VERIFICATION_STATES.VERIFIED;
          case SIGNATURE_VERIFICATION_TRANSITIONS.VERIFY_FAILURE:
          case SIGNATURE_VERIFICATION_TRANSITIONS.VERIFY_ERROR:
            this.events.push(event);
            return SIGNATURE_VERIFICATION_STATES.INVALID;
          default:
            return this.state;
        }
      case SIGNATURE_VERIFICATION_STATES.VERIFIED:
      case SIGNATURE_VERIFICATION_STATES.INVALID:
      case SIGNATURE_VERIFICATION_STATES.ERROR:
        return this.state;
      default:
        return SIGNATURE_VERIFICATION_STATES.ERROR;
    }
  }

  /**
   * Get the current state.
   *
   * @returns {string} - The current state.
   */
  getState(): string {
    return this.state;
  }

  /**
   * Get the verification events.
   *
   * @returns {string[]} - The verification events.
   */
  getEvents(): string[] {
    return this.events;
  }
}
