/**
 * An iterator that can be used to schema guard events.
 */
export class SchemaGuardIterator {
  private index = 0;
  private schemaGuard: SchemaGuard;
  private events: Event[];

  constructor(schemaGuard: SchemaGuard, events: Event[]) {
    this.schemaGuard = schemaGuard;
    this.events = events;
  }

  /**
   * Returns the next event that passes the schema guard, or undefined if no more events pass.
   */
  public async next(): Promise<Event | undefined> {
    while (this.index < this.events.length) {
      const event = this.events[this.index++];
      if (await this.schemaGuard.isValid(event)) {
        return event;
      }
    }
    return undefined;
  }
}
