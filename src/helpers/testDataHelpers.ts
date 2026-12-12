/** Generates a timestamp-based email to avoid collisions between test runs. */
export function uniqueEmail(): string {
  return `test_${Date.now()}@example.com`;
}