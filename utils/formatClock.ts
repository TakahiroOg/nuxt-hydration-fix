/** Deterministic: same timestamp in, same string out, on server and client. */
export function formatClock(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('en-GB', {
    timeZone: 'UTC',
    hour12: false,
  }) + ' UTC'
}
