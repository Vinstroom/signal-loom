/**
 * A simple event emitter for handling events and emitting them to listeners.
 */
export class EventEmitter {
  private listeners: Map<string, Set<(...args: any[]) => void>>;

  constructor() {
    this.listeners = new Map();
  }

  /**
   * Subscribes a listener to an event.
   * @param eventName - The name of the event to subscribe to.
   * @param listener - The callback function to invoke when the event is emitted.
   */
  on(eventName: string, listener: (...args: any[]) => void) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName)!.add(listener);
  }

  /**
   * Emits an event with the given arguments to all registered listeners.
   * @param eventName - The name of the event to emit.
   * @param ...args - The arguments to pass to the listeners.
   */
  emit(eventName: string, ...args: any[]) {
    if (this.listeners.has(eventName)) {
      for (const listener of this.listeners.get(eventName)!) {
        listener(...args);
      }
    }
  }

  /**
   * Unsubscribes a listener from an event.
   * @param eventName - The name of the event to unsubscribe from.
   * @param listener - The callback function to remove.
   */
  off(eventName: string, listener: (...args: any[]) => void) {
    if (this.listeners.has(eventName)) {
      const listeners = this.listeners.get(eventName)!;
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.listeners.delete(eventName);
      }
    }
  }
}
