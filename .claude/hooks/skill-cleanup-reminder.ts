import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const projectRoot = process.env['CLAUDE_PROJECT_DIR'] ?? process.cwd()
const SKILLS_FOLDER = path.join(projectRoot, '.claude', 'skills')
const STATE_FOLDER = path.join(projectRoot, '.agent-state')
const STAMP_FILE = path.join(STATE_FOLDER, 'skill-cleanup')
const DUE_AFTER_DAYS = 30
const MILLISECONDS_PER_DAY = 86_400_000
const DATE_LENGTH = 10
const NONE = 0

function hasSkills(): boolean {
  return (
    existsSync(SKILLS_FOLDER) &&
    readdirSync(SKILLS_FOLDER, { withFileTypes: true }).some((entry) => entry.isDirectory())
  )
}

function lastCleanup(): string | undefined {
  return existsSync(STAMP_FILE) ? readFileSync(STAMP_FILE, 'utf8').trim() : undefined
}

function isDue(last: string | undefined): boolean {
  if (last === undefined) {
    return true
  }
  const days = (Date.now() - Date.parse(last)) / MILLISECONDS_PER_DAY
  return Number.isNaN(days) || days >= DUE_AFTER_DAYS
}

function markDone(): void {
  mkdirSync(STATE_FOLDER, { recursive: true })
  writeFileSync(STAMP_FILE, `${new Date().toISOString().slice(NONE, DATE_LENGTH)}\n`)
}

function reminder(last: string | undefined): string {
  return [
    `The monthly skill cleanup is due (last done: ${last ?? 'never'}).`,
    'Tell the user at the start of this session. With their agreement, follow the monthly routine in AGENTS.md, then run `pnpm skills:cleaned`.',
  ].join('\n')
}

if (process.argv.includes('--done')) {
  markDone()
} else if (hasSkills() && isDue(lastCleanup())) {
  console.log(reminder(lastCleanup()))
}
