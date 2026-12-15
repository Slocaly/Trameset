import path from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { spawnSync } from 'node:child_process'

const AGENT_SCRIPT = path.join(import.meta.dirname, 'as-agent.ts')
const POLL_SECONDS = 30
const MAX_HOURS = 12
const SECONDS_PER_HOUR = 3600
const MILLISECONDS_PER_SECOND = 1000
const MAX_CONSECUTIVE_FAILURES = 10
const SUCCESS = 0
const NONE = 0
const ONE = 1
const TIMEOUT_EXIT_CODE = 8
const FAILURE_EXIT_CODE = 1
const USAGE_EXIT_CODE = 2
const NODE_AND_SCRIPT_ARGUMENTS = 2

interface Snapshot {
  comments: number
  reviews: number
  state: string
}

function isObject(value: unknown): value is object {
  return typeof value === 'object' && Boolean(value)
}

function readProperty(value: unknown, key: string): unknown {
  return isObject(value) && key in value ? Reflect.get(value, key) : undefined
}

function toSnapshot(value: unknown): Snapshot {
  const state = readProperty(value, 'state')
  const reviews = readProperty(value, 'reviews')
  const comments = readProperty(value, 'comments')
  if (typeof state !== 'string' || !Array.isArray(reviews) || !Array.isArray(comments)) {
    throw new TypeError('Unexpected pull request response')
  }
  return { comments: comments.length, reviews: reviews.length, state }
}

function readSnapshot(pullRequest: string): Snapshot | Error {
  const args = [AGENT_SCRIPT, 'gh', 'pr', 'view', pullRequest, '--json', 'state,reviews,comments']
  const result = spawnSync('node', args, { encoding: 'utf8' })
  if (result.status !== SUCCESS) {
    return new Error(result.stderr)
  }
  try {
    const parsed: unknown = JSON.parse(result.stdout)
    return toSnapshot(parsed)
  } catch (error) {
    return error instanceof Error ? error : new Error(String(error))
  }
}

function changeBetween(before: Snapshot, after: Snapshot): string | undefined {
  if (after.state !== before.state) {
    return 'state'
  }
  if (after.reviews !== before.reviews) {
    return 'review'
  }
  return after.comments === before.comments ? undefined : 'comment'
}

interface Watch {
  deadline: number
  failures: number
  initial: Snapshot
  pullRequest: string
}

type Outcome = { exitCode: number } | { watch: Watch }

function afterFailure(watch: Watch, error: Error): Outcome {
  const failures = watch.failures + ONE
  if (failures < MAX_CONSECUTIVE_FAILURES) {
    return { watch: { ...watch, failures } }
  }
  console.error(error.message)
  return { exitCode: FAILURE_EXIT_CODE }
}

function decide(watch: Watch, current: Snapshot | Error): Outcome {
  if (current instanceof Error) {
    return afterFailure(watch, current)
  }
  const change = changeBetween(watch.initial, current)
  if (change === undefined) {
    return { watch: { ...watch, failures: NONE } }
  }
  console.log(JSON.stringify({ change, pullRequest: watch.pullRequest, ...current }))
  return { exitCode: SUCCESS }
}

async function waitForChange(watch: Watch): Promise<number> {
  if (Date.now() >= watch.deadline) {
    return TIMEOUT_EXIT_CODE
  }
  await sleep(POLL_SECONDS * MILLISECONDS_PER_SECOND)
  const outcome = decide(watch, readSnapshot(watch.pullRequest))
  return 'exitCode' in outcome ? outcome.exitCode : waitForChange(outcome.watch)
}

const [pullRequest] = process.argv.slice(NODE_AND_SCRIPT_ARGUMENTS)
if (pullRequest === undefined) {
  console.error('Usage: wait-for-pr.ts <pull request number>')
  process.exitCode = USAGE_EXIT_CODE
} else {
  const initial = readSnapshot(pullRequest)
  if (initial instanceof Error) {
    console.error(initial.message)
    process.exitCode = FAILURE_EXIT_CODE
  } else if (initial.state === 'OPEN') {
    const deadline = Date.now() + MAX_HOURS * SECONDS_PER_HOUR * MILLISECONDS_PER_SECOND
    process.exitCode = await waitForChange({ deadline, failures: NONE, initial, pullRequest })
  } else {
    console.log(JSON.stringify({ change: 'state', pullRequest, ...initial }))
  }
}
