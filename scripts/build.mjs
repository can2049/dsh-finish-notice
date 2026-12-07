/**
 * Build the two runtime artifacts:
 *
 *   lib/index.js   Host half — plain ESM, loaded by the Cordis Loader.
 *   lib/client.js  Client half — one self-contained CJS factory wrapped in the
 *                  DSH browser module-loader call. Relative imports do not
 *                  resolve at runtime, so esbuild bundles everything except the
 *                  browser platform table (`react`).
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const lib = join(root, 'lib')

rmSync(lib, { recursive: true, force: true })
mkdirSync(lib, { recursive: true })

await build({
  entryPoints: [join(root, 'src/index.ts')],
  outfile: join(lib, 'index.js'),
  bundle: false,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  logLevel: 'info',
})

const client = await build({
  entryPoints: [join(root, 'src/client.tsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  mainFields: ['module', 'main'],
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
  banner: {
    js: [
      `window.__ModuleLoader__.load({`,
      `  id: ${JSON.stringify(pkg.name)},`,
      `  factory(require) {`,
      `    var module = { exports: {} };`,
      `    var exports = module.exports;`,
    ].join('\n'),
  },
  footer: {
    js: ['    return module.exports;', `  },`, `});`, ''].join('\n'),
  },
})

const clientOutput = client.outputFiles[0]
if (clientOutput === undefined) throw new Error('esbuild produced no client bundle')
writeFileSync(join(lib, 'client.js'), clientOutput.text)

console.log(`built ${pkg.name}: lib/index.js, lib/client.js (${clientOutput.contents.byteLength} bytes)`)