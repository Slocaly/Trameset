import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

const SKILLS_FOLDER = '.claude/skills'
const FRONTMATTER_FENCE = '---'
const FIELD = /^(?<key>[a-z-]+):\s*(?<value>.*)$/u
const NONE = 0
const FIRST_LINE = 1
const NOT_FOUND = -1
const FAILURE_EXIT_CODE = 1

function isObject(value: unknown): value is object {
  return typeof value === 'object' && Boolean(value)
}

function readProperty(value: unknown, key: string): unknown {
  return isObject(value) && key in value ? Reflect.get(value, key) : undefined
}

function subfolders(folder: string): string[] {
  if (!existsSync(folder)) {
    return []
  }
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

function frontmatterFields(text: string): Map<string, string> {
  const lines = text.split('\n')
  const fields = new Map<string, string>()
  if (lines[NONE] !== FRONTMATTER_FENCE) {
    return fields
  }
  const end = lines.indexOf(FRONTMATTER_FENCE, FIRST_LINE)
  for (const line of lines.slice(FIRST_LINE, end === NOT_FOUND ? undefined : end)) {
    const groups = FIELD.exec(line)?.groups
    if (groups !== undefined) {
      fields.set(groups['key'] ?? '', (groups['value'] ?? '').trim())
    }
  }
  return fields
}

function manifestProblems(name: string, folder: string): string[] {
  const file = path.join(folder, '.claude-plugin', 'plugin.json')
  if (!existsSync(file)) {
    return ['missing .claude-plugin/plugin.json']
  }
  try {
    const manifest: unknown = JSON.parse(readFileSync(file, 'utf8'))
    return readProperty(manifest, 'name') === name ? [] : [`plugin.json name must be "${name}"`]
  } catch {
    return ['.claude-plugin/plugin.json is not valid JSON']
  }
}

function skillFileProblems(name: string, folder: string): string[] {
  const file = path.join(folder, 'skills', name, 'SKILL.md')
  if (!existsSync(file)) {
    return [`missing skills/${name}/SKILL.md`]
  }
  const fields = frontmatterFields(readFileSync(file, 'utf8'))
  const problems: string[] = []
  if (fields.get('name') !== name) {
    problems.push(`SKILL.md name must be "${name}"`)
  }
  if ((fields.get('description') ?? '') === '') {
    problems.push('SKILL.md needs a description')
  }
  return problems
}

function evalProblems(folder: string): string[] {
  const evalsFolder = path.join(folder, 'evals')
  const cases = subfolders(evalsFolder).filter((name) =>
    existsSync(path.join(evalsFolder, name, 'prompt.md')),
  )
  return cases.length === NONE ? ['evals/ needs at least one case with a prompt.md'] : []
}

function problemsOf(name: string): string[] {
  const folder = path.join(SKILLS_FOLDER, name)
  return [
    ...manifestProblems(name, folder),
    ...skillFileProblems(name, folder),
    ...evalProblems(folder),
  ]
}

let failed = false
for (const name of subfolders(SKILLS_FOLDER)) {
  for (const problem of problemsOf(name)) {
    console.error(`${SKILLS_FOLDER}/${name}: ${problem}`)
    failed = true
  }
}
if (failed) {
  process.exitCode = FAILURE_EXIT_CODE
}
