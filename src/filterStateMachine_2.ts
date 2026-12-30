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
  condition?: (extraData: any) => boolean;
  action?: () => void;
};

const stateTransitions: FilterStateTransition[] = [
  { from: FilterState.IDLE, to: FilterState.MATCH, event: 'MATCH' },
  { from: FilterState.IDLE, to: FilterState.MISMATCH, event: 'MISMATCH' },
  { from: FilterState.MATCH, to: FilterState.IDLE, event: 'MISMATCH', condition: (data) => data.level !== 'info' },
  { from: FilterState.MISMATCH, to: FilterState.IDLE, event: 'MATCH', action: () => console.log('Reverted from mismatch.') },
];

class FilterStateMachine {
  private state = FilterState.IDLE;

  public processEvent(event: 'MATCH' | 'MISMATCH', extraData?: any): void {
    const transition = stateTransitions.find(
      (transition) =>
        transition.from === this.state && transition.event === event && (!transition.condition || transition.condition(extraData))
    );

    if (transition) {
      this.state = transition.to;
      if (transition.action) {
        transition.action();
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
