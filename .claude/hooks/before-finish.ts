import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'

const SUCCESS = 0
const BLOCKING_EXIT_CODE = 2
const LAST_LINES = 60
const MAX_OUTPUT_BYTES = 67_108_864
const projectRoot = process.env['CLAUDE_PROJECT_DIR'] ?? process.cwd()

function git(args: string[]): string {
  return execFileSync('git', args, { cwd: projectRoot, encoding: 'utf8' })
}

function projectFiles(): string[] {
  return git(['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
    .split('\0')
    .filter((file) => file !== '')
    .toSorted()
}

function fingerprint(): string {
  const hash = createHash('sha256')
  for (const file of projectFiles()) {
    const fullPath = path.join(projectRoot, file)
    if (existsSync(fullPath)) {
      hash.update(file).update('\0').update(readFileSync(fullPath))
    }
  }
  return hash.digest('hex')
}

function lastLines(text: string): string {
  return text.trim().split('\n').slice(-LAST_LINES).join('\n')
}

const stateFolder = path.join(projectRoot, '.agent-state')
const stateFile = path.join(stateFolder, 'check-passed')
const current = fingerprint()
const alreadyPassed = existsSync(stateFile) && readFileSync(stateFile, 'utf8') === current

if (!alreadyPassed) {
  const result = spawnSync('pnpm', ['check'], {
    cwd: projectRoot,
    encoding: 'utf8',
    maxBuffer: MAX_OUTPUT_BYTES,
  })
  if (result.status === SUCCESS) {
    mkdirSync(stateFolder, { recursive: true })
    writeFileSync(stateFile, current)
  } else {
    console.error(
      `pnpm check fails. Fix it before finishing:\n\n${lastLines(`${result.stdout}${result.stderr}`)}`,
    )
    process.exitCode = BLOCKING_EXIT_CODE
  }
}
