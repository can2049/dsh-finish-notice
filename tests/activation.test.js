/**
 * Activation check against the real Cordis container.
 *
 * The DSH Host activates a Client plugin through Cordis too, so the dependency
 * contract is worth testing against the real implementation rather than a fake:
 * `uiSession.sessionStatus` is a service of its own, registered as the dotted
 * key `uiSession.sessionStatus`, and Cordis keeps the plugin pending until every
 * declared inject exists. Reading it through the parent `uiSession` service
 * alone yields no status table, which is the failure this guards.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { Context, Service } from '@deepseek-ai/cordis'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CLIENT_SOURCE = readFileSync(join(root, 'lib/client.js'), 'utf8')

/** The Client bundle only reaches for React through the platform module table. */
const react = {
  createElement: () => null,
  Fragment: Symbol('Fragment'),
  useEffect: () => {},
  useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
  useSyncExternalStore: (subscribe, getSnapshot) => getSnapshot(),
}

/** Load the built bundle into a fake `window` and return its module definition. */
function loadClientBundle() {
  let definition
  const browserWindow = {
    Notification: class { static permission = 'granted' },
    localStorage: { getItem: () => '{}', setItem: () => {} },
    focus: () => {},
    __ModuleLoader__: {
      load: (registered) => { definition = registered },
    },
  }
  // eslint-disable-next-line no-new-func -- the bundle is a browser script, not a module.
  new Function('window', CLIENT_SOURCE)(browserWindow)
  assert.ok(definition, 'bundle registered a module definition')
  return definition
}

/** Settle Cordis's post-registration notifications. */
async function settle() {
  await new Promise((resolve) => { setImmediate(resolve) })
}

/** Register a service class that owns no behavior; `name` is the Cordis key. */
function provide(name, body = () => ({})) {
  return class extends Service {
    constructor(ctx) {
      super(ctx, name)
      Object.assign(this, body(this))
    }
  }
}

function createServices(registrations) {
  const Slots = provide('slots', () => ({
    inject: (_slot, callback) => callback(),
    register: (options) => {
      registrations.push(options.name)
      return () => {}
    },
  }))
  const Locale = provide('locale', () => ({
    register: () => () => {},
    bind: () => (key) => key,
  }))
  const Sessions = provide('sessions', () => ({
    list: { getSnapshot: () => ({ ids: [], byId: {}, phase: 'ready' }) },
  }))
  const Remote = provide('remote', () => ({ $on: () => () => {} }))
  const UiSession = provide('uiSession')
  const SessionStatus = provide('uiSession.sessionStatus', () => ({
    getSnapshot: () => new Map(),
    subscribe: () => () => {},
  }))
  return { Slots, Locale, Sessions, Remote, UiSession, SessionStatus }
}

test('activates when the sessionStatus sub-service arrives and seats both slots', async () => {
  const registrations = []
  const { Slots, Locale, Sessions, Remote, UiSession, SessionStatus } = createServices(registrations)
  const bundle = loadClientBundle()

  const app = new Context()
  await app.plugin(Slots)
  await app.plugin(Locale)
  await app.plugin(Sessions)
  await app.plugin(Remote)
  await app.plugin(UiSession)
  const plugin = bundle.factory((specifier) => {
    assert.equal(specifier, 'react')
    return react
  })
  await app.plugin(plugin)
  await settle()

  // The plugin is declared, not broken: Cordis holds it until every injected
  // service exists, and the status table is its own service.
  assert.deepEqual(registrations, [], 'the plugin waits for uiSession.sessionStatus')

  await app.plugin(SessionStatus)
  await settle()

  assert.deepEqual(registrations.sort(), ['settings.section', 'shell.overlay'])

  await app.fiber.dispose()
})
