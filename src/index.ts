/**
 * Host half of dsh-finish-notice.
 *
 * The whole capability is browser-side: the Client module (`lib/client.js`)
 * watches the forwarded Session events and raises notifications. This Host half
 * exists only so the bundle owns a Loader row, which is what makes the Client
 * module system publish that browser bundle.
 */
export const name = 'dsh-finish-notice'

/** No Host services are needed. */
export const inject: readonly string[] = []

export function apply(): void {}