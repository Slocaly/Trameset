import { existsSync, readFileSync } from 'node:fs'

const RULES_FILE = 'AGENTS.md'
const CLAUDE_FILE = 'CLAUDE.md'
const EXPECTED_CLAUDE_CONTENT = `@${RULES_FILE}\n`
const NONE = 0
const FAILURE_EXIT_CODE = 1

function problems(): string[] {
  if (!existsSync(RULES_FILE)) {
    return [`${RULES_FILE} is missing`]
  }
  if (!existsSync(CLAUDE_FILE)) {
    return [`${CLAUDE_FILE} is missing`]
  }
  if (readFileSync(CLAUDE_FILE, 'utf8') !== EXPECTED_CLAUDE_CONTENT) {
    return [`${CLAUDE_FILE} must contain only "@${RULES_FILE}"; put the rules in ${RULES_FILE}`]
  }
  return []
}

const found = problems()
for (const problem of found) {
  console.error(problem)
}
if (found.length > NONE) {
  process.exitCode = FAILURE_EXIT_CODE
}
