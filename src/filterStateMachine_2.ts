// src/filterStateMachine.ts

enum FilterState {
  IDLE,
  MATCH,
  MISMATCH,
}

type FilterStateTransition = {
  from: FilterState;
  to: FilterState;
  event: 'MATCH' | 'MISMATCH';
  action?: () => void;
};

const stateTransitions: FilterStateTransition[] = [
  { from: FilterState.IDLE, to: FilterState.MATCH, event: 'MATCH' },
  { from: FilterState.IDLE, to: FilterState.MISMATCH, event: 'MISMATCH' },
  { from: FilterState.MATCH, to: FilterState.IDLE, event: 'MISMATCH' },
  { from: FilterState.MISMATCH, to: FilterState.IDLE, event: 'MATCH' },
];

class FilterStateMachine {
  private state = FilterState.IDLE;

  public processEvent(event: 'MATCH' | 'MISMATCH', action?: () => void): void {
    const transition = stateTransitions.find(
      (transition) =>
        transition.from === this.state && transition.event === event
    );

    if (transition) {
      this.state = transition.to;
      if (action) {
        action();
      }
    }
  }

  public isIdle(): boolean {
    return this.state === FilterState.IDLE;
  }

  public isMatching(): boolean {
    return this.state === FilterState.MATCH;
  }

  public isMismatch(): boolean {
    return this.state === FilterState.MISMATCH;
  }
}

export default FilterStateMachine;
