/**
 * `settings.section` seat: the Notifications page.
 *
 * Every row writes the browser-local record through the shared settings store,
 * which re-renders the page and immediately affects the notifier. System
 * notifications need a user gesture, so permission is requested from the
 * explicit button rather than on mount. The test reminder repeats its own card
 * inline, because the page owns the foreground while the settings dialog is
 * open.
 */
import * as React from 'react'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import { NS, type FinishNoticeKey } from '../locales'
import type { Notice } from '../notices'
import type { SettingsStore, SettingKey } from '../settings'
import { currentPermission, requestPermission, type PermissionState } from '../platform'
import { CSS } from '../styles'

/** Business face the settings page receives from its registration. */
export interface SettingsSectionFace {
  /** Browser-local preference record. */
  settings: SettingsStore
  /** Raise one reminder now, ignoring the background rule; returns what was sent. */
  sendTest: () => Notice
}

/** Composed props of the `settings.section` entry. */
export type SettingsSectionProps =
  & PropsRuntime<'settings.section'>
  & PropsLocale<typeof NS>
  & InjectFace<SettingsSectionFace>

interface RowSpec {
  key: SettingKey
  label: FinishNoticeKey
  hint: FinishNoticeKey
}

/** Content switches, in display order. */
const CONTENT_ROWS: readonly RowSpec[] = [
  { key: 'enabled', label: 'settings.toggle.enabled', hint: 'settings.toggle.enabled.hint' },
  { key: 'onTurnEnd', label: 'settings.toggle.turnEnd', hint: 'settings.toggle.turnEnd.hint' },
  { key: 'onInteraction', label: 'settings.toggle.interaction', hint: 'settings.toggle.interaction.hint' },
  { key: 'onError', label: 'settings.toggle.error', hint: 'settings.toggle.error.hint' },
]

/**
 * @param props - the settings store, the test trigger, and the locale `t` seat.
 * @returns the Notifications page.
 */
export function SettingsSection(props: SettingsSectionProps): React.ReactElement {
  const { t, settings, sendTest } = props
  const current = React.useSyncExternalStore(settings.subscribe, settings.getSnapshot, settings.getSnapshot)
  const [permission, setPermission] = React.useState<PermissionState>(() => currentPermission())
  const [requesting, setRequesting] = React.useState(false)
  const [tested, setTested] = React.useState<Notice | null>(null)

  // The permission only changes through this page or the browser's own site
  // controls, so re-read it whenever the page is (re)mounted.
  React.useEffect(() => { setPermission(currentPermission()) }, [])

  const enable = (): void => {
    if (requesting) return
    setRequesting(true)
    void requestPermission().then((result) => {
      setPermission(result)
      setRequesting(false)
    })
  }

  const send = (): void => { setTested(sendTest()) }
  const gated = !current.enabled

  return (
    <section className="dsh-finish-notice-settings">
      <style>{CSS}</style>
      <h2 className="dsh-finish-notice-title">{t('settings.nav')}</h2>
      <p className="dsh-finish-notice-intro">{t('settings.intro')}</p>

      <div className="dsh-finish-notice-group">
        <h3 className="dsh-finish-notice-groupHead">{t('settings.section.behaviour')}</h3>
        {CONTENT_ROWS.map((row) => (
          <SettingRow
            key={row.key}
            label={t(row.label)}
            hint={t(row.hint)}
            checked={current[row.key] === true}
            disabled={row.key === 'enabled' ? false : gated}
            onToggle={(value) => { settings.patch(row.key, value) }}
          />
        ))}
      </div>

      <div className="dsh-finish-notice-group">
        <h3 className="dsh-finish-notice-groupHead">{t('settings.section.timing')}</h3>
        <SettingRow
          label={t('settings.toggle.onlyWhenBackground')}
          hint={t('settings.toggle.onlyWhenBackground.hint')}
          checked={current.onlyWhenBackground === true}
          disabled={gated}
          onToggle={(value) => { settings.patch('onlyWhenBackground', value) }}
        />
      </div>

      <div className="dsh-finish-notice-group">
        <h3 className="dsh-finish-notice-groupHead">{t('settings.section.channel')}</h3>
        <SettingRow
          label={t('settings.toggle.sound')}
          hint={t('settings.toggle.sound.hint')}
          checked={current.sound === true}
          disabled={gated}
          onToggle={(value) => { settings.patch('sound', value) }}
        />
        <div className="dsh-finish-notice-row">
          <div className="dsh-finish-notice-rowMain">
            <span className="dsh-finish-notice-rowLabel">{t('settings.permission.label')}</span>
            <span className="dsh-finish-notice-status" role="status" aria-live="polite">
              {permissionText(permission, t)}
            </span>
          </div>
        </div>
      </div>

      <div className="dsh-finish-notice-actions">
        {permission === 'default'
          ? (
            <button
              type="button"
              className="dsh-finish-notice-button dsh-finish-notice-button--primary"
              disabled={requesting}
              onClick={enable}
            >
              {requesting ? t('settings.permission.requesting') : t('settings.permission.enable')}
            </button>
          )
          : null}
        <button type="button" className="dsh-finish-notice-button" onClick={send}>
          {t('settings.test')}
        </button>
        <span className="dsh-finish-notice-status">{t('settings.test.hint')}</span>
      </div>

      {tested === null
        ? null
        : (
          <div className="dsh-finish-notice-preview" role="status" aria-live="polite">
            <p className="dsh-finish-notice-previewLabel">{t('settings.test.sent')}</p>
            <div className="dsh-finish-notice-previewCard">
              <span className="dsh-finish-notice-toastTitle">{tested.title}</span>
              <span className="dsh-finish-notice-toastText">{tested.body}</span>
            </div>
          </div>
        )}
    </section>
  )
}

/** One labelled preference row with a switch control. */
function SettingRow(props: {
  label: string
  hint: string
  checked: boolean
  disabled?: boolean
  onToggle: (value: boolean) => void
}): React.ReactElement {
  const disabled = props.disabled === true
  return (
    <div className={disabled ? 'dsh-finish-notice-row is-disabled' : 'dsh-finish-notice-row'}>
      <div className="dsh-finish-notice-rowMain">
        <span className="dsh-finish-notice-rowLabel">{props.label}</span>
        <span className="dsh-finish-notice-rowHint">{props.hint}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={props.checked ? 'true' : 'false'}
        aria-label={props.label}
        className="dsh-finish-notice-switch"
        disabled={disabled}
        onClick={() => { props.onToggle(!props.checked) }}
      >
        <span className="dsh-finish-notice-switchKnob" />
      </button>
    </div>
  )
}

/** Localized explanation for the current permission state. */
function permissionText(
  permission: PermissionState,
  t: SettingsSectionProps['t'],
): string {
  if (permission === 'granted') return t('settings.permission.granted')
  if (permission === 'denied') return t('settings.permission.denied')
  if (permission === 'unsupported') return t('settings.permission.unsupported')
  return t('settings.permission.default')
}