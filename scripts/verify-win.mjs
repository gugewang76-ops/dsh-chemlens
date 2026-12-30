// Run from a Node console. Electron is used only as a hidden Node CLI; no desktop session.
import { spawnSync } from 'node:child_process'
import { dirname, basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID, createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../QA/win')
const [mode, argument, expected, indexFile] = process.argv.slice(2)
if (!['local', 'upgrade'].includes(mode))
  throw Error('Usage: node scripts/verify-win.mjs local|upgrade path-to-tgz [sha256] [old-tgz]')
const exe = process.env.CHEMLENS_DSH_EXE
assert.ok(exe, 'Set CHEMLENS_DSH_EXE to the installed DeepSeek Harness executable.')
const runtime = join(dirname(exe), 'resources', 'app.asar', 'dsh', 'node_modules', '@deepseek-ai')
const cli = join(runtime, 'dsh', 'lib', 'bin.js')
const run = join(root, (mode === 'local' ? 'l' : 'g') + randomUUID().slice(0, 7))
const name = 'chemtest',
  home = join(run, 'd'),
  profile = join(home, 'profiles', name),
  work = join(run, 'w')
const temp = join(run, 'tmp'),
  cache = join(run, 'cache')
for (const folder of [run, home, work, temp, cache]) mkdirSync(folder, { recursive: true })
console.log('Isolated Windows check', basename(run))
const minimum = Object.fromEntries(
  Object.entries(process.env).filter(([key]) =>
    /^(systemroot|systemdrive|comspec|path|pathext|windir|programdata|programfiles|programfiles\(x86\)|commonprogramfiles|number_of_processors|processor_architecture|os)$/i.test(
      key,
    ),
  ),
)
const env = {
  ...minimum,
  ELECTRON_RUN_AS_NODE: '1',
  DSH_HOME: home,
  DSH_PROFILE_DIR: profile,
  CHEMLENS_RUNTIME: runtime,
  HOME: run,
  USERPROFILE: run,
  LOCALAPPDATA: cache,
  APPDATA: cache,
  XDG_CONFIG_HOME: cache,
  XDG_CACHE_HOME: cache,
  TEMP: temp,
  TMP: temp,
  TMPDIR: temp,
  PNPM_HOME: join(cache, 'pnpm'),
  npm_config_cache: join(cache, 'npm'),
  npm_config_store_dir: join(cache, 'store'),
  npm_config_update_notifier: 'false',
  npm_config_ignore_scripts: 'true',
  npm_config_audit: 'false',
  npm_config_fund: 'false',
  npm_config_userconfig: 'NUL',
  GIT_CONFIG_GLOBAL: 'NUL',
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'Never',
  NO_COLOR: '1',
  CI: '1',
  npm_config_offline: 'true',
}
function hidden(desc, args) {
  const proc = spawnSync(exe, ['--expose-internals', ...args], {
    cwd: work,
    env,
    windowsHide: true,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 150000,
    maxBuffer: 12 * 1024 * 1024,
  })
  if (proc.error || proc.status !== 0) {
    const why = [proc.error?.code, proc.stderr, desc === 'profile' ? null : proc.stdout]
      .filter(Boolean)
      .join('\n')
    throw Error(
      desc +
        ' failed ' +
        String(proc.status) +
        '\n' +
        why
          .replaceAll(run, '<run>')
          .replaceAll(root, '<qa>')
          .replace(/(token=)\S+/gi, '$1[redacted]')
          .slice(-2600),
    )
  }
  return proc.stdout
}
const invoke = (mode, ...args) =>
  hidden(mode, [join(dirname(fileURLToPath(import.meta.url)), 'check-win.mjs'), mode, ...args])
const summary = { mode }
hidden('profile', [cli, '--profile', name, '--from-default-profile', 'headless', '--dump-config'])

const pkg = 'dsh-chemlens'
const readMeta = () => JSON.parse(readFileSync(join(profile, 'package.json'), 'utf8'))
const installed = () => JSON.parse(readFileSync(join(profile, 'node_modules', pkg, 'package.json'), 'utf8'))
const add = (source, version) => {
  const spec = join(work, pkg + '-' + version + '.tgz')
  copyFileSync(resolve(source), spec)
  hidden('install ' + version, [
    cli,
    'plugin',
    '--profile',
    name,
    'add',
    '--offline',
    '--ignore-scripts',
    spec,
  ])
  assert.equal(installed().version, version)
  return readMeta()
}
if (mode === 'upgrade') {
  const before = add(indexFile, '0.1.0')
  assert.ok(before.dsh.profile.bundles.includes(pkg))
  summary.from = installed().version
  summary.before = before.dsh.profile.bundles
}
summary.archiveSha256 = createHash('sha256').update(readFileSync(argument)).digest('hex')
if (expected && expected !== '-') assert.equal(summary.archiveSha256, expected.toLowerCase())
const after = add(argument, '0.2.0')
assert.equal(after.dsh.profile.bundles.filter((x) => x === pkg).length, 1)
if (summary.before) assert.deepEqual(after.dsh.profile.bundles, summary.before)
assert.ok(hidden('installed', [cli, '--profile', name, '--dump-config']).includes(pkg))
invoke('host', mode, '')
summary.host = JSON.parse(readFileSync(join(work, 'host.json'), 'utf8'))
summary.result = 'PASS'
writeFileSync(join(run, 'verification.json'), JSON.stringify(summary, null, 2) + '\n')
console.log(
  'PASS',
  run,
  summary.from || 'clean',
  summary.host.version,
  summary.host.dsh,
  summary.host.tools.length,
  summary.host.report.sheets.length,
  summary.host.proteins.rows[0].uniprot,
)
