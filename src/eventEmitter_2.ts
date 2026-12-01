/**
 * EventEmitter class for handling and emitting events in the webhook and event stream router.
 */
export class EventEmitter {
  private events: Map<string, Set<(...args: any[]) => void>>;

  constructor() {
    this.events = new Map();
  }

  /**
   * Emits an event with the given name and arguments.
   * @param eventName - The name of the event to emit.
   * @param args - The arguments to pass to the event listeners.
   */
  emit(eventName: string, ...args: any[]): void {
    const listeners = this.events.get(eventName);
    if (listeners) {
      for (const listener of listeners) {
        listener(...args);
      }
    }
  }

  /**
   * Adds a listener for the given event.
   * @param eventName - The name of the event to listen for.
   * @param listener - The listener function to call when the event is emitted.
   */
  on(eventName: string, listener: (...args: any[]) => void): void {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }
    this.events.get(eventName)?.add(listener);
  }

  /**
   * Removes a listener for the given event.
   * @param eventName - The name of the event to remove the listener from.
   * @param listener - The listener function to remove.
   */
  off(eventName: string, listener: (...args: any[]) => void): void {
    const listeners = this.events.get(eventName);
    if (listeners) {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.events.delete(eventName);
      }
    }
  }
}
