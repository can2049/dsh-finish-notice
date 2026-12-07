/**
 * Browser-local reminder preferences.
 *
 * Notifications are a per-browser choice (they depend on that browser's
 * permission), so the record lives in `localStorage` rather than in the Host
 * settings document. A denied storage write only costs persistence.
 */
import type { ObservableSnapshot } from '@deepseek-ai/dsh-client-store'

/** The complete preference record. */
export interface NotificationSettings {
  /** Master switch; off means no reminder of any kind. */
  enabled: boolean
  /** Remind when a turn stops running. */
  onTurnEnd: boolean
  /** Remind for approval requests and user questions. */
  onInteraction: boolean
  /** Remind when a session reports an error. */
  onError: boolean
  /** Suppress reminders while this window is focused; default on. */
  onlyWhenBackground: boolean
  /** Play a short chime with each reminder. */
  sound: boolean
}

export type SettingKey = keyof NotificationSettings

const DEFAULT_SETTINGS: Readonly<NotificationSettings> = Object.freeze({
  enabled: true,
  onTurnEnd: true,
  onInteraction: true,
  onError: false,
  onlyWhenBackground: true,
  sound: true,
})

const SETTING_KEYS: readonly SettingKey[] = [
  'enabled',
  'onTurnEnd',
  'onInteraction',
  'onError',
  'onlyWhenBackground',
  'sound',
]

/** Storage namespace; bump the version when a field's meaning changes. */
export const STORAGE_KEY = 'dsh-finish-notice/settings.v1'

/** The minimal `localStorage` face this module needs (kept narrow for tests). */
export interface SettingsStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

/** Settings record plus its write path, consumed by the settings page and the notifier. */
export interface SettingsStore extends ObservableSnapshot<NotificationSettings> {
  /** Replace one field and publish the new record. */
  patch(key: SettingKey, value: boolean): void
  /** Restore every default. */
  reset(): void
  /** Write the current record without changing it (first-run marker). */
  persist(): void
}

/** Coerce an untrusted stored value into a complete record. */
function normalizeSettings(raw: unknown): NotificationSettings {
  const next: NotificationSettings = { ...DEFAULT_SETTINGS }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return next
  const record = raw as Record<string, unknown>
  for (const key of SETTING_KEYS) {
    const value = record[key]
    if (typeof value === 'boolean') next[key] = value
  }
  return next
}

/** Read the persisted record, falling back to defaults on any storage failure. */
function readSettings(storage: SettingsStorage | undefined): NotificationSettings {
  if (storage === undefined) return { ...DEFAULT_SETTINGS }
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (raw === null) return { ...DEFAULT_SETTINGS }
    return normalizeSettings(JSON.parse(raw))
  } catch (error) {
    console.warn('[dsh-finish-notice] cannot read notification settings:', error)
    return { ...DEFAULT_SETTINGS }
  }
}

/** Persist the complete record; a denied write only costs persistence. */
function writeSettings(storage: SettingsStorage | undefined, settings: NotificationSettings): void {
  if (storage === undefined) return
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (error) {
    console.warn('[dsh-finish-notice] cannot save notification settings:', error)
  }
}

/** Create the observable settings record. */
export function createSettingsStore(storage: SettingsStorage | undefined): SettingsStore {
  let value = readSettings(storage)
  const listeners = new Set<() => void>()
  const publish = (): void => {
    for (const listener of [...listeners]) {
      try {
        listener()
      } catch (error) {
        console.warn('[dsh-finish-notice] settings listener failed:', error)
      }
    }
  }
  return {
    getSnapshot: () => value,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    patch: (key, next) => {
      if (value[key] === next) return
      value = { ...value, [key]: next }
      writeSettings(storage, value)
      publish()
    },
    reset: () => {
      value = { ...DEFAULT_SETTINGS }
      writeSettings(storage, value)
      publish()
    },
    persist: () => {
      writeSettings(storage, value)
    },
  }
}