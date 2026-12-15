import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const STDIN = 0
const SUCCESS = 0
const BLOCKING_EXIT_CODE = 2
const NONE = 0
const LINTABLE_FILE = /\.[cm]?[jt]sx?$/u
const projectRoot = process.env['CLAUDE_PROJECT_DIR'] ?? process.cwd()

interface StepResult {
  failed: boolean
  output: string
}

function isObject(value: unknown): value is object {
  return typeof value === 'object' && Boolean(value)
}

function readProperty(value: unknown, key: string): unknown {
  return isObject(value) && key in value ? Reflect.get(value, key) : undefined
}

function editedFile(rawInput: string): string | undefined {
  const parsed: unknown = JSON.parse(rawInput)
  const filePath = readProperty(readProperty(parsed, 'tool_input'), 'file_path')
  if (typeof filePath !== 'string') {
    return undefined
  }
  const relativePath = path.relative(projectRoot, filePath)
  const isInsideProject = !relativePath.startsWith('..') && !path.isAbsolute(relativePath)
  return isInsideProject && existsSync(filePath) ? relativePath : undefined
}

function run(command: string, args: string[]): StepResult {
  const result = spawnSync(command, args, { cwd: projectRoot, encoding: 'utf8' })
  return { failed: result.status !== SUCCESS, output: `${result.stdout}${result.stderr}`.trim() }
}

function problemsIn(file: string): string[] {
  run('pnpm', ['exec', 'oxfmt', file])
  const steps = [run('node', ['.github/scripts/no-comments.ts'])]
  if (LINTABLE_FILE.test(file)) {
    steps.push(run('pnpm', ['exec', 'oxlint', file]))
  }
  return steps.filter((step) => step.failed).map((step) => step.output)
}

const file = editedFile(readFileSync(STDIN, 'utf8'))
const problems = file === undefined ? [] : problemsIn(file)
if (problems.length > NONE) {
  console.error(problems.join('\n\n'))
  process.exitCode = BLOCKING_EXIT_CODE
}
