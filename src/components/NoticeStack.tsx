/**
 * `shell.overlay` seat: the in-page reminder stack.
 *
 * One card per reminder, newest first. Clicking the body opens the reminder's
 * session (when it has one); the close button dismisses it. A card dismisses
 * itself only after the page has been visible for its lifetime — a reminder
 * raised while the tab is in the background waits for the user to come back.
 *
 * A card whose OS notification could not be raised carries the permission state
 * and, while the browser still allows asking, a one-click enable button: the
 * click is the user gesture browsers require before a page may move a reminder
 * into the OS notification area.
 */
import * as React from 'react'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { Notice, NoticeStore } from '../notices'
import { NS } from '../locales'
import { CSS } from '../styles'

/** Business face the overlay entry receives from its registration. */
export interface NoticeStackFace {
  /** The shared reminder stack. */
  notices: NoticeStore
  /** Open the session a reminder belongs to. */
  onOpen: (notice: Notice) => void
  /** Ask for the notification permission, then replay the reminder to the OS. */
  onEnable: (notice: Notice) => void
}

/** Composed props of the `shell.overlay` entry. */
export type NoticeStackProps =
  & PropsRuntime<'shell.overlay'>
  & PropsLocale<typeof NS>
  & InjectFace<NoticeStackFace>

/**
 * @param props - the shared stack plus the locale `t` seat.
 * @returns the stack container; empty while no reminder is live.
 */
export function NoticeStack(props: NoticeStackProps): React.ReactElement {
  const { t, notices, onOpen, onEnable } = props
  const items = React.useSyncExternalStore(notices.subscribe, notices.getSnapshot, notices.getSnapshot)
  return (
    <React.Fragment>
      <style>{CSS}</style>
      {/* Kept mounted so the live region exists before its first message; the
          host overlay layer forces pointer events on direct children, so the
          gap area stays click-through through an inline declaration. */}
      <div
        className="dsh-finish-notice-stack"
        role="status"
        aria-live="polite"
        style={{ pointerEvents: 'none' }}
      >
        {items.map((notice) => (
          <Toast
            key={notice.id}
            notice={notice}
            t={t}
            onDismiss={notices.dismiss}
            onOpen={onOpen}
            onEnable={onEnable}
          />
        ))}
      </div>
    </React.Fragment>
  )
}

interface ToastProps {
  notice: Notice
  t: NoticeStackProps['t']
  onDismiss: (id: string) => void
  onOpen: (notice: Notice) => void
  onEnable: (notice: Notice) => void
}

/** One reminder card. */
function Toast({ notice, t, onDismiss, onOpen, onEnable }: ToastProps): React.ReactElement {
  const pauseRef = React.useRef<() => void>(() => {})
  const resumeRef = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    const ttl = notice.ttlMs
    if (ttl === undefined) return
    let timer: number | undefined
    let remaining = ttl
    let since = 0
    let hovering = false
    const stop = (): void => {
      if (timer === undefined) return
      window.clearTimeout(timer)
      timer = undefined
    }
    const start = (): void => {
      if (timer !== undefined || hovering) return
      if (document.visibilityState !== 'visible') return
      since = Date.now()
      timer = window.setTimeout(() => { onDismiss(notice.id) }, remaining)
    }
    const pause = (): void => {
      if (timer === undefined) return
      stop()
      remaining = Math.max(0, remaining - (Date.now() - since))
    }
    const onVisibility = (): void => {
      if (document.visibilityState === 'visible') start()
      else pause()
    }
    pauseRef.current = () => { hovering = true; pause() }
    resumeRef.current = () => { hovering = false; start() }
    start()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [notice.id, notice.ttlMs, onDismiss])

  const content = (
    <React.Fragment>
      <span className="dsh-finish-notice-toastTitle">{notice.title}</span>
      <span className="dsh-finish-notice-toastText">{notice.body}</span>
    </React.Fragment>
  )
  const clickable = notice.sessionId !== undefined

  return (
    <div
      className="dsh-finish-notice-toast"
      onMouseEnter={() => { pauseRef.current() }}
      onMouseLeave={() => { resumeRef.current() }}
      onFocus={() => { pauseRef.current() }}
      onBlur={() => { resumeRef.current() }}
    >
      <div className="dsh-finish-notice-toastRow">
        {clickable
          ? (
            <button
              type="button"
              className="dsh-finish-notice-toastBody"
              title={t('toast.open')}
              onClick={() => {
                onOpen(notice)
                onDismiss(notice.id)
              }}
            >
              {content}
            </button>
          )
          : <div className="dsh-finish-notice-toastBodyStatic">{content}</div>}
        <button
          type="button"
          className="dsh-finish-notice-toastClose"
          aria-label={t('toast.close')}
          title={t('toast.close')}
          onClick={() => { onDismiss(notice.id) }}
        >
          {'\u00d7'}
        </button>
      </div>
      {notice.permission === undefined
        ? null
        : (
          <div className="dsh-finish-notice-perm">
            <span className="dsh-finish-notice-permText">
              {notice.permission === 'default'
                ? t('toast.permission.off')
                : notice.permission === 'denied'
                  ? t('toast.permission.blocked')
                  : t('toast.permission.unsupported')}
            </span>
            {notice.permission === 'default'
              ? (
                <button
                  type="button"
                  className="dsh-finish-notice-permAction"
                  onClick={() => { onEnable(notice) }}
                >
                  {t('toast.permission.enable')}
                </button>
              )
              : null}
          </div>
        )}
    </div>
  )
}