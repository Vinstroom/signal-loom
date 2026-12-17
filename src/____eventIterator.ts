/**
 * A generator utility that receives webhooks and event streams, and fans them out.
 *
 * Yields an event object with the following structure:
 * {
 *   signature: string,
 *   data: { [key: string]: any },
 *   headers: { [key: string]: string },
 *   streamId?: string,
 *   attempt?: number,
 *   retrybackoff?: number,
 *   dlq?: boolean,
 *   rawEvent?: string,
 * }
 *
 * This module depends on:
 * - `rateCalculator` for rate shaping
 * - `filterRuleParser` for applying filter rules
 * - `signatureValidator` for signature verification
 * - Other utility modules like `log`, `transformPayload`, etc.
 *
 * Optionally takes a filter function that filters out events based on the data object.
 * If a filter function is provided, only the events that pass the filter will be yielded.
 *
 * @param eventStream - The event stream to fan out.
 * @param filter - An optional filter function that takes an event object and returns a boolean.
 * @yield event - Yields an event object.
 */
export function* eventIterator(
  eventStream: AsyncIterable<Buffer>,
  filter?: (event: {
    signature: string;
    data: { [key: string]: any };
    headers: { [key: string]: string };
    streamId?: string;
    attempt?: number;
    retrybackoff?: number;
    dlq?: boolean;
    rawEvent?: string;
  }) => boolean
): AsyncGenerator<
  {
    signature: string;
    data: { [key: string]: any };
    headers: { [key: string]: string };
    streamId?: string;
    attempt?: number;
    retrybackoff?: number;
    dlq?: boolean;
    rawEvent?: string;
  },
  void
> {
  for await (const chunk of eventStream) {
    // Deserialize the chunk into an event object.
    const event: { signature: string; data: { [key: string]: any }; headers: { [key: string]: string }; streamId?: string; attempt?: number; retrybackoff?: number; dlq?: boolean; rawEvent?: string } = {
      signature: '',
      data: {},
      headers: {},
      streamId: '',
      attempt: 0,
      retrybackoff: 0,
      dlq: false,
      rawEvent: chunk.toString('utf8'),
    };

    // Apply filter if provided.
    if (filter && !filter(event)) continue;

    // Yield the event object.
    yield event;
  }
}
