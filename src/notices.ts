/**
 * The fallback reminder stack.
 *
 * System notifications are the normal channel; the notifier pushes here only
 * when the OS path is unavailable. The `shell.overlay` seat renders the newest
 * few, and replacing an entry with the same id keeps the newest copy, so
 * repeated reminders for one session do not stack up.
 */
import type { ObservableSnapshot } from '@deepseek-ai/dsh-client-store'
import type { SessionId } from '@deepseek-ai/dsh-session/types'

/** Why a reminder was raised; drives copy and the per-kind switches. */
export type NoticeKind = 'turn-end' | 'interaction' | 'error' | 'test' | 'welcome'

/** One reminder shown in the page and mirrored to the system notification area. */
export interface Notice {
  /** Stable identity; a later reminder for the same subject replaces this one. */
  readonly id: string
  readonly kind: NoticeKind
  readonly title: string
  readonly body: string
  /** Session the reminder belongs to; absent on the test and welcome reminders. */
  readonly sessionId?: SessionId
  /** Auto-dismiss lifetime in milliseconds; omitted means the card stays. */
  readonly ttlMs?: number
  /**
   * Permission state when the OS notification could not be raised, so the card
   * can explain the gap and offer the one-click enable path.
   */
  readonly permission?: 'default' | 'denied' | 'unsupported'
}

/** Reminder stack face shared by the notifier and the overlay seat. */
export interface NoticeStore extends ObservableSnapshot<readonly Notice[]> {
  /** Add or replace one reminder, keeping at most `limit` entries. */
  push(notice: Notice): void
  /** Remove one reminder by id. */
  dismiss(id: string): void
}

/**
 * @param limit - how many reminders stay visible; older ones fall off.
 * @returns the live reminder stack.
 */
export function createNoticeStore(limit: number): NoticeStore {
  let items: readonly Notice[] = []
  const listeners = new Set<() => void>()
  const publish = (): void => {
    for (const listener of [...listeners]) {
      try {
        listener()
      } catch (error) {
        console.warn('[dsh-finish-notice] notice listener failed:', error)
      }
    }
  }
  return {
    getSnapshot: () => items,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    push: (notice) => {
      items = [notice, ...items.filter((item) => item.id !== notice.id)].slice(0, limit)
      publish()
    },
    dismiss: (id) => {
      if (!items.some((item) => item.id === id)) return
      items = items.filter((item) => item.id !== id)
      publish()
    },
  }
}