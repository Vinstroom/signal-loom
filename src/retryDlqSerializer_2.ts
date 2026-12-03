import { strict as assert } from 'node:assert';

// ... (other types and functions remain unchanged)

// ─── Formatting ───────────────────────────────────────────────────────────────
/** Format a DlqEntry for human-readable output. */
export function formatDlqEntry(entry: DlqEntry): string {
  const { id, originalPayload, error, timestamp, retryCount, rateLimitReset, deliveryLog } = entry;
  const errorMsg = typeof error === 'string' ? error : error?.message || 'No error message';
  const logEntries = deliveryLog?.map((log) => `  - ${log}`) || [];

  return `
Entry ID: ${id}
Payload: ${JSON.stringify(originalPayload)}
Error: ${errorMsg}
Timestamp: ${new Date(timestamp).toISOString()}
Retry Count: ${retryCount}
Rate Limit Reset: ${rateLimitReset === undefined ? 'not set' : new Date(rateLimitReset).toISOString()}
Delivery Log:
${logEntries.join('\n')}
  `.trim();
}

// ... (other functions remain unchanged)

// ... (internal validators remain unchanged)
