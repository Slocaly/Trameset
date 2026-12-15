import { readFileSync } from 'node:fs'

const CODEOWNERS_FILE = '.github/CODEOWNERS'
const OWNER = '@Slocaly'
const PROTECTED_PATTERNS = [
  '/packages/canut/',
  '/.github/',
  '/.claude/',
  '/AGENTS.md',
  '/CLAUDE.md',
  'package.json',
  '/pnpm-lock.yaml',
  '/pnpm-workspace.yaml',
  'tsconfig*.json',
  '.oxlintrc*.json',
  '/.oxfmtrc.json',
  'vite.config.ts',
  'vitest.config.ts',
  '/turbo.json',
  '/knip.json',
]
const NONE = 0
const FAILURE_EXIT_CODE = 1

function ownersByPattern(text: string): Map<string, string[]> {
  const owners = new Map<string, string[]>()
  for (const line of text.split('\n')) {
    const [pattern, ...patternOwners] = line.trim().split(/\s+/u)
    if (pattern !== undefined && pattern !== '') {
      owners.set(pattern, patternOwners)
    }
  }
  return owners
}

const owners = ownersByPattern(readFileSync(CODEOWNERS_FILE, 'utf8'))
const unprotected = PROTECTED_PATTERNS.filter(
  (pattern) => owners.get(pattern)?.includes(OWNER) !== true,
)

for (const pattern of unprotected) {
  console.error(`${CODEOWNERS_FILE} must give ${OWNER} ownership of ${pattern}`)
}
if (unprotected.length > NONE) {
  process.exitCode = FAILURE_EXIT_CODE
}
