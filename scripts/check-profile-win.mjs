// Read-only inspection of an existing desktop profile. The only install
// operation here is a lockfile-only simulation in a separate DSH_HOME.
// No project, chat, credentials or runtime settings enter the simulation.
import { createHash, randomUUID } from 'node:crypto'
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  constants,
  realpathSync,
  existsSync,
} from 'node:fs'
import { join, resolve, dirname, basename } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'

const [arg, expected] = process.argv.slice(2)
const online=process.argv.includes('--public-metadata')
const pkg = 'dsh-chemlens',
  filename = pkg + '-0.2.0.tgz'
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const rel = resolve(arg)
assert.equal(basename(rel), filename)
assert.equal(sha(rel), expected.toLowerCase())
const dshHome = realpathSync(join(homedir(), '.dsh'))
const original = join(dshHome, 'profiles', 'desktop')
const backup = join(dshHome, 'backups', 'chemlens-' + randomUUID().slice(0, 10))
const scratch = join(backup, 'test')
const sim = join(scratch, 'profiles', 'trial')
const archive = join(dshHome, 'local-plugins', pkg, filename)
const meta = (dir, file = 'package.json') => JSON.parse(readFileSync(join(dir, file), 'utf8'))
const profile = meta(original)
assert.equal(profile.dependencies[pkg], '0.1.0')
assert.equal(meta(join(original, 'node_modules', pkg)).version, '0.1.0')
assert.equal(profile.dsh.profile.bundles.filter((v) => v === pkg).length, 1)
mkdirSync(join(backup, 'before'), { recursive: true })
mkdirSync(join(scratch, 'tmp'), { recursive: true })
mkdirSync(sim, { recursive: true })
mkdirSync(dirname(archive), { recursive: true })
if (!existsSync(archive)) copyFileSync(rel, archive, constants.COPYFILE_EXCL)
assert.equal(sha(archive), expected.toLowerCase())
const names = ['package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml']
for (const name of names)
  for (const dir of [join(backup, 'before'), sim]) {
    copyFileSync(join(original, name), join(dir, name), constants.COPYFILE_EXCL)
  }
const exe = process.env.CHEMLENS_DSH_EXE
assert.ok(exe, 'Set CHEMLENS_DSH_EXE to the installed DeepSeek Harness executable.')
const cli = join(
  dirname(exe),
  'resources',
  'app.asar',
  'dsh',
  'node_modules',
  '@deepseek-ai',
  'dsh',
  'lib',
  'bin.js',
)
const clean = Object.fromEntries(
  Object.entries(process.env).filter(([key]) =>
    /^(systemroot|systemdrive|comspec|path|pathext|windir|programdata|programfiles|programfiles\(x86\)|commonprogramfiles|number_of_processors|processor_architecture|os)$/i.test(
      key,
    ),
  ),
)
const env = {
  ...clean,
  ELECTRON_RUN_AS_NODE: '1',
  DSH_HOME: scratch,
  DSH_PROFILE_DIR: sim,
  HOME: scratch,
  USERPROFILE: scratch,
  LOCALAPPDATA: join(homedir(),'AppData','Local'),
  APPDATA: scratch,
  XDG_CONFIG_HOME: scratch,
  TEMP: join(scratch, 'tmp'),
  TMP: join(scratch, 'tmp'),
  npm_config_offline: online?'false':'true',
  npm_config_ignore_scripts: 'true',
  npm_config_userconfig: 'NUL',
  npm_config_fund: 'false',
  npm_config_audit: 'false',
  npm_config_update_notifier: 'false',
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'Never',
  CI: '1',
  NO_COLOR: '1',
}
console.log('Snapshot', backup)
const proc = spawnSync(
  exe,
  [
    '--expose-internals',
    cli,
    'plugin',
    '--profile',
    'trial',
    'add',
    '--lockfile-only',
    '--ignore-scripts',
    ...(online?['--registry','https://registry.npmjs.org']:['--offline']),
    archive,
  ],
  {
    cwd: scratch,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 210000,
    encoding: 'utf8',
    env,
  },
)
// The CLI tries to load every enabled bundle after pnpm exits. With
// --lockfile-only an isolated directory has no installed packages. Require
// the verified manifest, integrity, and full lock comparison below.
const missingModules = !existsSync(join(sim, 'node_modules')) &&
  /dsh: cannot resolve profile bundle/.test(proc.stderr+'\n'+proc.stdout) &&
  !/ERR_PNPM|Command failed with exit code/.test(proc.stderr+'\n'+proc.stdout)
if(proc.status!==0 && missingModules)console.log('Lockfile-only profile cannot load bundles. Verifying the generated lockfile separately.')
if (proc.error || (proc.status !== 0 && !missingModules)) {
  console.log('Could not simulate', proc.status, proc.error?.code)
  console.log(
    (proc.stderr + '\n' + proc.stdout)
      .split('\n')
      .filter((l) => /ERR_|Error:|failed|offline/i.test(l))
      .slice(-5)
      .map((v) => v.replace(/(token=)\S+/gi, '$1[redacted]').slice(0, 220)),
  )
  process.exit(2)
}
const edited = meta(sim)
const spec = edited.dependencies[pkg]
assert.ok(spec.startsWith('file:') && spec.endsWith(filename))
const integrity = 'sha512-' + createHash('sha512').update(readFileSync(archive)).digest('base64')
assert.ok(readFileSync(join(sim, 'pnpm-lock.yaml'), 'utf8').split(/\r?\n/).some(l=>l.includes(integrity)&&l.includes(filename)))
edited.dependencies[pkg] = profile.dependencies[pkg]
assert.deepEqual(edited, profile)
const normalized = (path) => {
  const lines = readFileSync(join(path, 'pnpm-lock.yaml'), 'utf8').split(/\r?\n/),
    all = []
  let skip = 0
  for (const line of lines) {
    if (!line.trim()) continue
    const spaces = line.length - line.trimStart().length
    if (skip && spaces > skip) continue
    skip = 0
    if (line.includes(pkg)) {
      skip = spaces
      continue
    }
    all.push(line.replace(/(file:|link:)((?:\.\.\/)+)/g,(_,type,up)=>type+resolve(path,up).replaceAll('\\','/')+'/'))
  }
  return all
}
const originalLock = normalized(original)
const previewLock = normalized(sim)
const changes = originalLock.filter((x,i) => x!==previewLock[i])
if (originalLock.length!==previewLock.length)changes.push('length')
const summary = {
  sha256: expected,
  originalCount: Object.keys(profile.dependencies).length,
  bundleCount: profile.dsh.profile.bundles.length,
  otherLockChanges: changes.length,
  manifestUnchangedExceptChemLens: true,
  lockOnly:true,
  cliExit:proc.status,
}
console.log(JSON.stringify(summary))
if (changes.length) {
  console.log('Other lockfile differences, review before upgrading.')
  process.exit(3)
}
for (const name of names) assert.equal(sha(join(original, name)), sha(join(backup, 'before', name)))
writeFileSync(join(backup, 'verified.json'), JSON.stringify(summary, null, 2), { flag: 'wx' })
console.log('PASS desktop upgrade preview')
