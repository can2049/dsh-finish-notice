/**
 * Behaviour checks for the built client bundle.
 *
 * The bundle runs in Node against a fake module loader, a fake Cordis context,
 * and fake browser globals; components are registered, never rendered. This
 * covers the wiring that is invisible in a type check: which events are
 * subscribed, when a reminder is suppressed, that reminders go to the system
 * notification rather than the page, and that the fallback card can enable the
 * OS path.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CLIENT_SOURCE = readFileSync(join(root, 'lib/client.js'), 'utf8')

const DEFAULT_RECORD = JSON.stringify({
  enabled: true,
  onTurnEnd: true,
  onInteraction: true,
  onError: false,
  onlyWhenBackground: true,
  sound: true,
})

const reactStub = {
  createElement: () => null,
  Fragment: Symbol('Fragment'),
  useEffect: () => {},
  useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
  useSyncExternalStore: (subscribe, getSnapshot) => getSnapshot(),
}

/** Load the client bundle into `browserWindow` and return the definition it registered. */
function loadBundle(browserWindow) {
  let definition
  browserWindow.__ModuleLoader__ = { load: (registered) => { definition = registered } }
  // eslint-disable-next-line no-new-func -- the bundle is a browser script, not a module.
  new Function('window', CLIENT_SOURCE)(browserWindow)
  assert.ok(definition, 'bundle registered a module definition')
  return definition
}

/**
 * Build a fake Client context plus helpers to drive the registered events.
 * @param options.sessionRows - session list rows keyed by id.
 * @param options.storageSeed - localStorage entries layered over stored defaults.
 * @param options.firstRun - start with empty storage (the first-run hint fires).
 * @param options.permission - Notification.permission for this run.
 */
function createHarness(options = {}) {
  /** Services the plugin declares; the `uiSession` proxy admits sub-services from it. */
  let declaredInject
  const sessionRows = options.sessionRows ?? {}
  const storageSeed = options.firstRun === true
    ? {}
    : { 'dsh-finish-notice/settings.v1': DEFAULT_RECORD, ...(options.storageSeed ?? {}) }
  const notifications = []
  const openedSessions = []
  const listeners = new Map()
  const registrations = []
  const storage = new Map(Object.entries(storageSeed))
  const localeDictionaries = new Map()
  const statusListeners = new Set()
  let statusSnapshot = new Map()
  let activeLocale = 'zh'

  class FakeNotification {
    static permission = options.permission ?? 'granted'
    static requestPermission = () => {
      FakeNotification.permission = 'granted'
      return Promise.resolve('granted')
    }
    constructor(title, init) {
      this.title = title
      this.init = init
      this.body = init.body
      this.tag = init.tag
      this.closed = false
      notifications.push(this)
    }
    close() { this.closed = true }
  }

  const fakeWindow = {
    __ModuleLoader__: { load: () => { throw new Error('unexpected second registration') } },
    Notification: FakeNotification,
    localStorage: {
      getItem: (key) => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => { storage.set(key, String(value)) },
    },
    focus: () => {},
  }

  const ctx = {
    effect: (callback) => {
      const dispose = callback()
      return () => { if (typeof dispose === 'function') dispose() }
    },
    locale: {
      register: (ns, dictionaries) => {
        localeDictionaries.set(ns, dictionaries)
        return () => { localeDictionaries.delete(ns) }
      },
      bind: (ns) => (key, params) => {
        const dictionaries = localeDictionaries.get(ns)
        const template = dictionaries?.[activeLocale]?.[key] ?? dictionaries?.en?.[key] ?? key
        if (params === undefined) return template
        return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
      },
    },
    // `uiSession.sessionStatus` is a Cordis sub-service, not a member of the
    // `uiSession` service object: Cordis forwards the dotted read only when the
    // plugin declared the dotted name in `inject`. A bare `uiSession` inject
    // yields no status table and activation fails, so the fake enforces the
    // same rule the running Host enforces.
    uiSession: new Proxy({
      sessionStatus: {
        getSnapshot: () => statusSnapshot,
        subscribe: (listener) => {
          statusListeners.add(listener)
          return () => { statusListeners.delete(listener) }
        },
      },
    }, {
      get(target, property, receiver) {
        if (property === 'sessionStatus' && !declaredInject?.has('uiSession.sessionStatus')) {
          throw new Error('cannot get property "uiSession.sessionStatus" without inject')
        }
        return Reflect.get(target, property, receiver)
      },
    }),
    sessions: {
      list: {
        getSnapshot: () => ({ ids: Object.keys(sessionRows), byId: sessionRows, phase: 'ready' }),
        subscribe: () => () => {},
      },
    },
    remote: {
      $on: (event, listener) => {
        const entries = listeners.get(event) ?? []
        entries.push(listener)
        listeners.set(event, entries)
        return () => {
          const current = listeners.get(event) ?? []
          listeners.set(event, current.filter((entry) => entry !== listener))
        }
      },
    },
    slots: {
      inject: (_key, callback) => callback(),
      register: (registrationOptions, component) => {
        registrations.push({ options: registrationOptions, component })
        return () => {}
      },
    },
    get: (name) => (name === 'uiWorkspace'
      ? { openSession: (sessionId) => { openedSessions.push(sessionId) } }
      : undefined),
  }

  const definition = loadBundle(fakeWindow)
  const fakeRequire = (specifier) => {
    if (specifier === 'react') return reactStub
    throw new Error(`unexpected require: ${specifier}`)
  }
  const plugin = definition.factory(fakeRequire)
  declaredInject = new Set(plugin.inject)
  plugin.apply(ctx)

  const registrationFor = (slotName) => {
    const found = registrations.find((entry) => entry.options.name === slotName)
    assert.ok(found, `registered into ${slotName}`)
    return found
  }

  return {
    plugin,
    ctx,
    notifications,
    openedSessions,
    storage,
    registrations,
    fakeWindow,
    setLocale: (locale) => { activeLocale = locale },
    emit(event, ...args) {
      for (const listener of listeners.get(event) ?? []) listener(...args)
    },
    listenersFor: (event) => listeners.get(event) ?? [],
    overlayFace: () => registrationFor('shell.overlay').options.inject(),
    notices: () => registrationFor('shell.overlay').options.inject().notices.getSnapshot(),
    settingsFace: () => registrationFor('settings.section').options.inject(),
    setStatus(entries) {
      statusSnapshot = new Map(Object.entries(entries))
      for (const listener of [...statusListeners]) listener()
    },
  }
}

/** A page nobody is looking at; reminders are allowed. */
function backgroundPage() {
  globalThis.document = { visibilityState: 'hidden', hasFocus: () => false }
}

/** A page in focus; `onlyWhenBackground` suppresses reminders. */
function focusedPage() {
  globalThis.document = { visibilityState: 'visible', hasFocus: () => true }
}

/** Wait for the async permission round trip inside the plugin. */
async function settle() {
  await new Promise((resolve) => { setImmediate(resolve) })
}

test.afterEach(() => { delete globalThis.document })

test('declares every service it reads, including the sessionStatus sub-service', () => {
  backgroundPage()
  const harness = createHarness()
  // A bare `uiSession` admits only the parent service; the status table is its
  // own sub-service and activation reads it, so both names must be declared.
  assert.deepEqual(harness.plugin.inject, [
    'slots',
    'locale',
    'sessions',
    'remote',
    'uiSession',
    'uiSession.sessionStatus',
  ])
  assert.equal(harness.listenersFor('api-session/status').length, 1)
  assert.equal(harness.listenersFor('api-session/error').length, 1)
  const slots = harness.registrations.map((entry) => entry.options.name).sort()
  assert.deepEqual(slots, ['settings.section', 'shell.overlay'])
})

test('a finished turn raises one system notification and no in-page card', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha', cwd: '/work/alpha' } } })
  harness.emit('api-session/status', 'session-a', false)

  assert.equal(harness.notifications.length, 1)
  assert.equal(harness.notifications[0].tag, 'dsh-finish-notice:session-a')
  assert.equal(harness.notifications[0].init.requireInteraction, true)
  assert.equal(harness.notifications[0].init.silent, false)
  assert.match(harness.notifications[0].body, /Alpha/u)
  assert.deepEqual(harness.notices(), [])
})

test('a running transition is not a completion', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', true)
  assert.deepEqual(harness.notifications, [])
})

test('subagent sessions never raise a reminder', () => {
  backgroundPage()
  const harness = createHarness({
    sessionRows: {
      'session-a': { id: 'session-a', displayTitle: 'Alpha', parentId: 'session-root' },
      'session-b': { id: 'session-b', displayTitle: 'Beta', origin: 'subagent' },
    },
  })
  harness.emit('api-session/status', 'session-a', false)
  harness.emit('api-session/status', 'session-b', false)
  assert.deepEqual(harness.notifications, [])
  assert.deepEqual(harness.notices(), [])
})

test('the background-only rule suppresses reminders while the page has focus', () => {
  focusedPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', false)
  assert.deepEqual(harness.notifications, [])

  harness.settingsFace().settings.patch('onlyWhenBackground', false)
  harness.emit('api-session/status', 'session-a', false)
  assert.equal(harness.notifications.length, 1)
})

test('a pending approval raises exactly one notification per request', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  const waiting = {
    'session-a': {
      running: true,
      pendingInteraction: { key: 'approval-1', kind: 'approval', sessionId: 'session-a', toolName: 'bash' },
      completionUnread: false,
    },
  }
  harness.setStatus(waiting)
  assert.equal(harness.notifications.length, 1)
  assert.match(harness.notifications[0].body, /bash/u)

  // The UI re-publishes the same wait while it is still open: no second reminder.
  harness.setStatus(waiting)
  assert.equal(harness.notifications.length, 1)

  // A second request after the first was answered is a new wait.
  harness.setStatus({ 'session-a': { running: true, completionUnread: false } })
  harness.setStatus({
    'session-a': {
      running: true,
      pendingInteraction: { key: 'approval-2', kind: 'approval', sessionId: 'session-a', toolName: 'bash' },
      completionUnread: false,
    },
  })
  assert.equal(harness.notifications.length, 2)
})

test('a pending question and a pending plan review use their own copy', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.setStatus({
    'session-a': {
      running: true,
      pendingInteraction: { key: 'question-1', kind: 'question', sessionId: 'session-a' },
      completionUnread: false,
    },
  })
  assert.equal(harness.notifications[0].title, '等待你的回答')

  harness.setStatus({ 'session-a': { running: true, completionUnread: false } })
  harness.setStatus({
    'session-a': {
      running: true,
      pendingInteraction: { key: 'plan-1', kind: 'plan-review', sessionId: 'session-a' },
      completionUnread: false,
    },
  })
  assert.equal(harness.notifications[1].title, '等待你审查计划')
})

test('an error reminder is opt-in', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/error', 'session-a', 'boom')
  assert.deepEqual(harness.notifications, [])

  harness.settingsFace().settings.patch('onError', true)
  harness.emit('api-session/error', 'session-a', 'boom')
  assert.equal(harness.notifications.length, 1)
  assert.match(harness.notifications[0].body, /boom/u)
})

test('the master switch and per-kind switches gate reminders', () => {
  backgroundPage()
  const harness = createHarness({
    sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } },
    storageSeed: { 'dsh-finish-notice/settings.v1': JSON.stringify({ enabled: false }) },
  })
  harness.emit('api-session/status', 'session-a', false)
  assert.deepEqual(harness.notifications, [])

  const { settings } = harness.settingsFace()
  settings.patch('enabled', true)
  settings.patch('onTurnEnd', false)
  harness.emit('api-session/status', 'session-a', false)
  assert.deepEqual(harness.notifications, [])

  settings.patch('onTurnEnd', true)
  harness.emit('api-session/status', 'session-a', false)
  assert.equal(harness.notifications.length, 1)
})

test('repeated reminders for one session share an OS notification tag', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', false)
  harness.emit('api-session/status', 'session-a', false)
  assert.equal(harness.notifications.length, 2)
  assert.deepEqual(harness.notifications.map((entry) => entry.tag), [
    'dsh-finish-notice:session-a',
    'dsh-finish-notice:session-a',
  ])
})

test('a notification click opens its session and closes the notification', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', false)
  const notification = harness.notifications[0]
  notification.onclick()
  assert.deepEqual(harness.openedSessions, ['session-a'])
  assert.equal(notification.closed, true)
})

test('the test action sends a notification and returns its preview card', () => {
  focusedPage()
  const harness = createHarness()
  const sent = harness.settingsFace().sendTest()
  assert.equal(sent.kind, 'test')
  assert.equal(sent.title, '测试提醒')
  assert.equal(harness.notifications.length, 1)
  assert.deepEqual(harness.notices(), [])
})

test('settings persist to localStorage and coerce bad records', () => {
  backgroundPage()
  const harness = createHarness({ storageSeed: { 'dsh-finish-notice/settings.v1': '{"sound":"yes","onError":true}' } })
  const { settings } = harness.settingsFace()
  assert.equal(settings.getSnapshot().sound, true)
  assert.equal(settings.getSnapshot().onError, true)

  settings.patch('sound', false)
  assert.equal(JSON.parse(harness.storage.get('dsh-finish-notice/settings.v1')).sound, false)
})

test('a denied permission falls back to the in-page card', () => {
  backgroundPage()
  const harness = createHarness({ permission: 'denied', sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', false)
  assert.deepEqual(harness.notifications, [])
  assert.equal(harness.notices().length, 1)
  assert.equal(harness.notices()[0].permission, 'denied')
})

test('a missing permission card offers enable and replays the reminder to the OS', async () => {
  backgroundPage()
  const harness = createHarness({ permission: 'default', sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.emit('api-session/status', 'session-a', false)

  const card = harness.notices()[0]
  assert.equal(card.permission, 'default')
  assert.deepEqual(harness.notifications, [])

  harness.overlayFace().onEnable(card)
  await settle()

  assert.equal(harness.notifications.length, 1)
  assert.equal(harness.notifications[0].tag, 'dsh-finish-notice:session-a')
  assert.deepEqual(harness.notices(), [])
})

test('the first run explains the feature only while the OS path is unavailable', () => {
  backgroundPage()
  const blocked = createHarness({ firstRun: true, permission: 'default' })
  assert.equal(blocked.notices()[0].kind, 'welcome')
  assert.equal(blocked.notices()[0].title, '提醒已开启')
  assert.equal(blocked.notices()[0].permission, 'default')
  assert.deepEqual(JSON.parse(blocked.storage.get('dsh-finish-notice/settings.v1')), {
    enabled: true,
    onTurnEnd: true,
    onInteraction: true,
    onError: false,
    onlyWhenBackground: true,
    sound: true,
  })
  // The record exists now, so a later page load must not repeat the hint.
  const reload = createHarness()
  assert.deepEqual(reload.notices(), [])

  // With permission granted there is nothing to explain.
  const ready = createHarness({ firstRun: true, permission: 'granted' })
  assert.deepEqual(ready.notices(), [])
})

test('English copy is used in the system notification', () => {
  backgroundPage()
  const harness = createHarness({ sessionRows: { 'session-a': { id: 'session-a', displayTitle: 'Alpha' } } })
  harness.setLocale('en')
  harness.emit('api-session/status', 'session-a', false)
  assert.equal(harness.notifications[0].title, 'Task finished')
})
