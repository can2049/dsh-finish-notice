/**
 * Client half of dsh-finish-notice.
 *
 * Raises a reminder when a turn stops running, when a new pending interaction
 * (approval, question, plan review) appears, or when a Session reports an
 * error. Reminders are system notifications; the in-page stack exists only as a
 * degradation for a browser or environment that cannot show them, and it
 * carries the one-click permission path.
 *
 * Every registration rides the plugin fiber (`ctx.effect`, `ctx.remote.$on`,
 * `ctx.slots.register`), so disabling or removing the bundle removes the
 * listeners, the fallback seat, and the settings page with it.
 */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-api-gateway/client'
import type {} from '@deepseek-ai/dsh-api-remotes/client'
import type {} from '@deepseek-ai/dsh-api-session-controller/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-approval/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-session/client'
import type {} from '@deepseek-ai/dsh-client-ui-session-status/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-user-questions/client'
import type {} from '@deepseek-ai/dsh-client-ui-workspace/client'
import type { SessionPendingInteraction } from '@deepseek-ai/dsh-client-ui-session/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { TypertClientEventListener, TypertRemoteEvent } from '@deepseek-ai/dsh-typert-protocol'

import type { Translate } from '@deepseek-ai/dsh-client-ui-slots'
import { EN, NS, ZH, type FinishNoticeKey } from './locales'
import { createNoticeStore, type Notice } from './notices'
import { createSettingsStore, STORAGE_KEY, type SettingsStorage } from './settings'
import { createChime, currentPermission, pageIsActive, requestPermission } from './platform'
import { NoticeStack } from './components/NoticeStack'
import { SettingsSection } from './components/SettingsSection'

/** Visible reminders; older ones fall off the stack. */
const TOAST_LIMIT = 3

/** How long one card stays after the page becomes visible. */
const TOAST_TTL_MS = 12_000

/** The first-run hint stays a little longer than an ordinary reminder. */
const WELCOME_TTL_MS = 20_000

/**
 * Services awaited before the plugin activates; `uiWorkspace` is optional at
 * click time.
 *
 * `uiSession.sessionStatus` is its own Cordis service (provided by
 * `@deepseek-ai/dsh-client-ui-session-status`) rather than a member of
 * `uiSession`, so reading it requires injecting the dotted name: `uiSession`
 * alone only admits the parent service.
 */
export const inject: readonly string[] = ['slots', 'locale', 'sessions', 'remote', 'uiSession', 'uiSession.sessionStatus']

/** Why the agent is waiting; mirrors the pending interaction's domain discriminator. */
type WaitingKind = 'approval' | 'question' | 'plan-review'

/** Detail carried by one reminder, depending on why it was raised. */
interface ReminderDetail {
  /** Wake-up kind for an interaction reminder. */
  waiting?: WaitingKind | undefined
  /** Approval tool name. */
  tool?: string | undefined
  /** Failure chain for an error reminder. */
  message?: string | undefined
}

/** Permission state a card can report; `granted` never reaches a card. */
type UnavailablePermission = NonNullable<Notice['permission']>

/** Card badge for a missing OS notification; empty while permission is granted. */
function permissionBadge(): { permission?: UnavailablePermission } {
  const state = currentPermission()
  return state === 'granted' ? {} : { permission: state }
}

/** Resolve `localStorage` without letting a blocked storage area fail activation. */
function safeStorage(): SettingsStorage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined
  }
}

/**
 * Install the reminder listeners, the overlay seat, and the settings page.
 * @param ctx - the Client root context this plugin fiber runs on.
 */
export function apply(ctx: Context): void {
  const storage = safeStorage()
  const settings = createSettingsStore(storage)
  const notices = createNoticeStore(TOAST_LIMIT)
  const chime = createChime()
  const bind = () => ctx.locale.bind(NS)
  /** No stored record yet: this browser has never seen a reminder preference. */
  const firstRun = (() => {
    if (storage === undefined) return false
    try {
      return storage.getItem(STORAGE_KEY) === null
    } catch {
      return false
    }
  })()

  ctx.effect(() => () => { chime.dispose() }, 'finish-notice: chime')

  /** Human label for a Session: durable title, then directory basename, then the id. */
  const titleOf = (sessionId: SessionId): string => {
    try {
      const row = ctx.sessions.list.getSnapshot().byId[sessionId]
      if (row !== undefined) {
        if (row.displayTitle.trim() !== '') return row.displayTitle
        if (row.title !== undefined && row.title.trim() !== '') return row.title
        if (row.cwd !== undefined && row.cwd.trim() !== '') {
          const parts = row.cwd.split(/[\\/]/u).filter((part) => part !== '')
          const last = parts[parts.length - 1]
          if (last !== undefined) return last
          return row.cwd
        }
      }
    } catch (error) {
      console.warn('[dsh-finish-notice] cannot read the session title:', error)
    }
    const raw = String(sessionId)
    return raw.length > 18 ? `${raw.slice(0, 18)}\u2026` : raw
  }

  /** Subagent sessions finish constantly; only their root conversation is worth a reminder. */
  const isSubagent = (sessionId: SessionId): boolean => {
    try {
      const row = ctx.sessions.list.getSnapshot().byId[sessionId]
      return row !== undefined && (row.parentId !== undefined || row.origin === 'subagent')
    } catch {
      return false
    }
  }

  /** Focus the browser and show the reminder's Session. */
  const openSession = (sessionId: SessionId | undefined): void => {
    try {
      window.focus()
    } catch {
      /* focus is best effort */
    }
    if (sessionId === undefined) return
    try {
      const workspace = ctx.get('uiWorkspace')
      if (workspace !== undefined && workspace !== null) workspace.openSession(sessionId)
    } catch (error) {
      console.warn('[dsh-finish-notice] cannot open the session:', error)
    }
  }

  /** Raise one system notification; false when the browser cannot or may not show it. */
  const showSystemNotification = (notice: Notice): boolean => {
    if (currentPermission() !== 'granted') return false
    try {
      const notification = new window.Notification(notice.title, {
        body: notice.body,
        tag: notice.sessionId === undefined ? 'dsh-finish-notice' : `dsh-finish-notice:${notice.sessionId}`,
        silent: false,
        requireInteraction: true,
      })
      notification.onclick = () => {
        openSession(notice.sessionId)
        try {
          notification.close()
        } catch {
          /* already closed */
        }
      }
      notification.onerror = () => {
        try {
          notification.close()
        } catch {
          /* already closed */
        }
      }
      return true
    } catch (error) {
      console.warn('[dsh-finish-notice] cannot show the system notification:', error)
      return false
    }
  }

  /** Build one reminder, publish it to the stack, and mirror it to the OS. */
  const remind = (kind: 'turn-end' | 'interaction' | 'error', sessionId: SessionId, detail: ReminderDetail = {}): boolean => {
    const current = settings.getSnapshot()
    if (!current.enabled) return false
    if (kind === 'turn-end' && !current.onTurnEnd) return false
    if (kind === 'interaction' && !current.onInteraction) return false
    if (kind === 'error' && !current.onError) return false
    if (current.onlyWhenBackground && pageIsActive()) return false

    const t = bind()
    const title = titleOf(sessionId)
    const time = new Date().toLocaleTimeString()
    let notice: Notice
    if (kind === 'turn-end') {
      notice = {
        id: `turn-end:${sessionId}`,
        kind,
        sessionId,
        title: t('notice.turnEnd.title'),
        body: t('notice.turnEnd.body', { title, time }),
      }
    } else if (kind === 'interaction') {
      notice = noticeForWaiting(sessionId, detail.waiting ?? 'question', title, detail, t, time)
    } else {
      notice = {
        id: `error:${sessionId}`,
        kind,
        sessionId,
        title: t('notice.error.title'),
        body: t('notice.error.body', { title, message: detail.message ?? '' }),
      }
    }
    const shown = showSystemNotification(notice)
    if (!shown) {
      // System notifications are the one reminder channel. The in-page card is a
      // degradation only: it keeps the reminder visible (and offers the enable
      // path) when the OS path is unavailable, instead of dropping it silently.
      notices.push({ ...notice, ttlMs: TOAST_TTL_MS, ...permissionBadge() })
      if (current.sound) chime.play()
    }
    return shown
  }

  /** One test reminder, delivered regardless of the background rule; returns what was sent. */
  const sendTest = (): Notice => {
    const t = bind()
    const notice: Notice = {
      id: 'test',
      kind: 'test',
      title: t('notice.test.title'),
      body: t('notice.test.body'),
      ttlMs: TOAST_TTL_MS,
    }
    const shown = showSystemNotification(notice)
    if (!shown && settings.getSnapshot().sound) chime.play()
    return { ...notice, ...(shown ? {} : permissionBadge()) }
  }

  /**
   * Card action: ask for the browser permission from a real click, then replay
   * the same reminder as a system notification. This is the one path that moves
   * a reminder from the page into the OS notification area on first use.
   */
  const enableSystemNotifications = (notice: Notice): void => {
    void requestPermission().then((state) => {
      if (state === 'granted') {
        showSystemNotification(notice)
        notices.dismiss(notice.id)
        return
      }
      notices.push({ ...notice, permission: state === 'unsupported' ? 'unsupported' : 'denied' })
    })
  }

  ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'finish-notice: dictionaries')

  // First run: only while the OS path is unavailable, say the feature exists and
  // where to turn notifications on, then record defaults so the hint never
  // repeats. A reminder nobody can receive teaches nothing.
  if (firstRun) {
    if (currentPermission() !== 'granted') {
      const t = bind()
      notices.push({
        id: 'welcome',
        kind: 'welcome',
        title: t('notice.welcome.title'),
        body: t('notice.welcome.body'),
        ttlMs: WELCOME_TTL_MS,
        ...permissionBadge(),
      })
    }
    settings.persist()
  }

  ctx.effect(() => {
    const disposers: Array<() => void> = []
    /** Subscribe with the event's own listener type; a failure only loses that reminder. */
    const subscribe = <E extends TypertRemoteEvent>(
      event: E,
      listener: TypertClientEventListener<E>,
    ): void => {
      try {
        disposers.push(ctx.remote.$on(event, listener))
      } catch (error) {
        console.warn(`[dsh-finish-notice] cannot listen to ${event}:`, error)
      }
    }

    // A turn that stops running has finished. `agent/status` only fires on
    // transitions, so this is a real completion rather than a page-load state.
    subscribe('api-session/status', (sessionId, running) => {
      if (running) return
      try {
        if (isSubagent(sessionId)) return
        remind('turn-end', sessionId)
      } catch (error) {
        console.warn('[dsh-finish-notice] turn-end reminder failed:', error)
      }
    })

    // Approval and question waterfalls are deliberately NOT observed here: a
    // waterfall listener that never runs cannot remind (the approvals UI claims
    // the request and waits), and listener order between plugins is not ours to
    // control. Instead watch the pending-interaction state the UI publishes,
    // which is the same fact the approval card and composer render from.

    subscribe('api-session/error', (sessionId, message) => {
      try {
        if (isSubagent(sessionId)) return
        remind('error', sessionId, { message })
      } catch (error) {
        console.warn('[dsh-finish-notice] error reminder failed:', error)
      }
    })

    return () => {
      for (const dispose of disposers) {
        try {
          dispose()
        } catch (error) {
          console.warn('[dsh-finish-notice] cannot remove a listener:', error)
        }
      }
    }
  }, 'finish-notice: remote events')

  ctx.effect(() => {
    const source = ctx.uiSession.sessionStatus
    /** Interaction key last reminded per Session; a new key is a new wait. */
    const waiting = new Map<SessionId, string>()
    const sync = (): void => {
      try {
        const snapshot = source.getSnapshot()
        for (const [sessionId, status] of snapshot) {
          const interaction = status.pendingInteraction
          if (interaction === undefined) {
            waiting.delete(sessionId)
            continue
          }
          if (waiting.get(sessionId) === interaction.key) continue
          waiting.set(sessionId, interaction.key)
          if (isSubagent(sessionId)) continue
          remind('interaction', sessionId, detailFor(interaction))
        }
      } catch (error) {
        console.warn('[dsh-finish-notice] interaction reminder failed:', error)
      }
    }
    const unsubscribe = source.subscribe(sync)
    sync()
    return () => {
      unsubscribe()
      waiting.clear()
    }
  }, 'finish-notice: pending interactions')

  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'finish-notice.toasts',
    order: 90,
    locale: NS,
    inject: () => ({
      notices,
      onOpen: (notice: Notice) => { openSession(notice.sessionId) },
      onEnable: (notice: Notice) => { enableSystemNotifications(notice) },
    }),
  }, NoticeStack))

  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'finish-notice',
    order: 25,
    label: () => bind()('settings.nav'),
    locale: NS,
    inject: () => ({ settings, sendTest }),
  }, SettingsSection))
}

/** Interaction reminder for the kind of wait the agent is in. */
function noticeForWaiting(
  sessionId: SessionId,
  waiting: WaitingKind,
  sessionTitle: string,
  detail: ReminderDetail,
  t: Translate<FinishNoticeKey>,
  time: string,
): Notice {
  if (waiting === 'approval') {
    return {
      id: `interaction:${sessionId}`,
      kind: 'interaction',
      sessionId,
      title: t('notice.approval.title'),
      body: t('notice.approval.body', { title: sessionTitle, time, tool: detail.tool ?? '?' }),
    }
  }
  if (waiting === 'plan-review') {
    return {
      id: `interaction:${sessionId}`,
      kind: 'interaction',
      sessionId,
      title: t('notice.planReview.title'),
      body: t('notice.planReview.body', { title: sessionTitle, time }),
    }
  }
  return {
    id: `interaction:${sessionId}`,
    kind: 'interaction',
    sessionId,
    title: t('notice.question.title'),
    body: t('notice.question.body', { title: sessionTitle, time }),
  }
}

/** Map a pending interaction to the reminder detail it should produce. */
function detailFor(interaction: SessionPendingInteraction): ReminderDetail {
  if (interaction.kind === 'approval') {
    return { waiting: 'approval', tool: typeof interaction.toolName === 'string' ? interaction.toolName : undefined }
  }
  if (interaction.kind === 'plan-review') return { waiting: 'plan-review' }
  return { waiting: 'question' }
}
