/**
 * Static checks for the bundle manifest, the installed entry files, and the
 * built client wrapper. These are the parts DSH validates or resolves by name,
 * so a regression here breaks installation or activation rather than one view.
 */
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path) => readFileSync(join(root, path), 'utf8')
const pkg = JSON.parse(read('package.json'))

test('manifest declares the bundle patch and the web client half', () => {
  assert.equal(pkg.name, 'dsh-finish-notice')
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.private, undefined)
  assert.match(pkg.repository.url, /github\.com\/can2049\/dsh-finish-notice/)
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.dsh.client.immediately, true)
  assert.equal(pkg.exports['./client'], './lib/client.js')
  assert.equal(pkg.exports['./icon'], './icon.svg')
  assert.ok(pkg.files.includes('lib'))
  assert.ok(pkg.files.includes('cordis.patch.yml'))
})

test('bundle patch inserts exactly one row named after the package', () => {
  const patch = read(pkg.dsh.bundle.patch)
  assert.match(patch, /^- insert:/m)
  assert.match(patch, /id: finish-notice/)
  assert.match(patch, /name: 'dsh-finish-notice'/)
  const inserted = patch.split('\n').filter((line) => /^\s+-\s+id:/.test(line))
  assert.equal(inserted.length, 1)
})

test('the build target and the declared minimum DSH version are stated once', () => {
  assert.ok(pkg.engines.dsh.length > 0)
  const dsh = Object.entries(pkg.devDependencies)
    .filter(([name]) => name.startsWith('@deepseek-ai/dsh-'))
    .map(([, version]) => version)
  assert.ok(dsh.length > 0, 'the DSH client contracts are dev dependencies')
  assert.deepEqual([...new Set(dsh)], [dsh[0]], 'every DSH package is pinned to one release')
})

test('locale resources carry display metadata and a real detail document', () => {
  for (const locale of ['en', 'zh']) {
    const dict = JSON.parse(read(`locale/${locale}.json`))
    assert.ok(dict.meta.title.length > 0, `${locale} title`)
    assert.ok(dict.meta.description.length > 0, `${locale} description`)
    assert.ok(statSync(join(root, dict.meta.detail)).size > 0, `${locale} detail document`)
  }
})

test('icon is a self-contained SVG inside the size limit', () => {
  const icon = read(pkg.exports['./icon'])
  assert.match(icon.trimStart(), /^<svg[\s>]/)
  assert.doesNotMatch(icon, /<script|<foreignObject|<image/)
  assert.ok(Buffer.byteLength(icon) <= 256 * 1024)
})

test('built client wrapper registers the package id and requires only react', () => {
  const client = read(pkg.exports['./client'])
  assert.match(client, /window\.__ModuleLoader__\.load\(\{/)
  assert.match(client, /id: "dsh-finish-notice"/)
  const requires = [...client.matchAll(/require\("([^"]+)"\)/gu)].map((match) => match[1])
  assert.deepEqual([...new Set(requires)], ['react'])
})

test('built client injects the sessionStatus sub-service it reads', () => {
  const client = read(pkg.exports['./client'])
  const inject = /var inject = (\[[^\]]*\])/u.exec(client)
  assert.ok(inject, 'the bundle declares its inject list')
  assert.ok(
    JSON.parse(inject[1]).includes('uiSession.sessionStatus'),
    'the committed build matches src/client.tsx',
  )
})

test('built host half exports the plugin shape', () => {
  const host = read(pkg.exports['.'])
  assert.match(host, /function apply\(/)
  assert.match(host, /const name = "dsh-finish-notice"/)
  assert.match(host, /export \{/)
})
