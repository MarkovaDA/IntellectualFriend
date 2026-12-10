/**
 * Turns a caught value of any type into a readable error message.
 *
 * @param error - Caught value: an `Error` or anything else that was thrown.
 * @returns The error's `message`, or the value converted to a string.
 *
 * @example
 * getErrorMessage(new Error('Not found')); // 'Not found'
 * getErrorMessage('Timeout'); // 'Timeout'
 */
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
