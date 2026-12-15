import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const SKILLS_FOLDER = '.claude/skills'
const RESULTS_FOLDER = '.agent-state/evals'
const SKILL_NAME = /^[a-z][a-z0-9-]*$/u
const RUNS_PER_CASE = 3
const MAX_COST_USD = 2
const COST_DECIMALS = 3
const GAIN_DECIMALS = 2
const SUCCESS = 0
const FAILURE_EXIT_CODE = 1
const USAGE_EXIT_CODE = 2
const NODE_AND_SCRIPT_ARGUMENTS = 2
const NO_DIFFERENCE = 0

interface EvalResult {
  cost: number
  gain: number
  partial: boolean
  passed: number
  total: number
}

function isObject(value: unknown): value is object {
  return typeof value === 'object' && Boolean(value)
}

function readProperty(value: unknown, key: string): unknown {
  return isObject(value) && key in value ? Reflect.get(value, key) : undefined
}

function readNumber(value: unknown, key: string): number {
  const property = readProperty(value, key)
  if (typeof property !== 'number') {
    throw new TypeError(`Unexpected eval result: "${key}" is not a number`)
  }
  return property
}

function missingParts(skillFolder: string): string[] {
  const required = [
    path.join(skillFolder, '.claude-plugin', 'plugin.json'),
    path.join(skillFolder, 'evals'),
  ]
  return required.filter((part) => !existsSync(part))
}

function readEvalResult(resultFile: string): EvalResult {
  const result: unknown = JSON.parse(readFileSync(resultFile, 'utf8'))
  const aggregates = readProperty(result, 'aggregates')
  return {
    cost: readNumber(result, 'costUsd'),
    gain: readNumber(aggregates, 'meanDelta'),
    partial: readProperty(result, 'partial') === true,
    passed: readNumber(aggregates, 'casesPassed'),
    total: readNumber(aggregates, 'casesTotal'),
  }
}

function failuresOf(result: EvalResult, exitCode: number | null): string[] {
  const failures: string[] = []
  if (exitCode !== SUCCESS || result.partial) {
    failures.push('the eval did not complete, or a case is below the threshold')
  }
  if (result.passed < result.total) {
    failures.push(`${result.passed} of ${result.total} cases pass`)
  }
  if (result.gain <= NO_DIFFERENCE) {
    failures.push('the model does as well without this skill: delete it')
  }
  return failures
}

function summaryOf(result: EvalResult): string {
  const gain = result.gain.toFixed(GAIN_DECIMALS)
  const cost = result.cost.toFixed(COST_DECIMALS)
  return `${result.passed}/${result.total} cases pass, gain over no skill ${gain}, cost USD ${cost}`
}

function runEval(skillFolder: string, resultFile: string): number | null {
  const args = [
    'plugin',
    'eval',
    skillFolder,
    '--trust-plugin',
    '--ablation',
    'with-without',
    '--runs',
    String(RUNS_PER_CASE),
    '--max-cost-usd',
    String(MAX_COST_USD),
    '--no-publish',
    '--json',
    resultFile,
  ]
  return spawnSync('claude', args, { stdio: ['ignore', 'inherit', 'inherit'] }).status
}

function report(resultFile: string, exitCode: number | null): number {
  const result = readEvalResult(resultFile)
  console.log(summaryOf(result))
  const failures = failuresOf(result, exitCode)
  for (const failure of failures) {
    console.error(failure)
  }
  return failures.length === NO_DIFFERENCE ? SUCCESS : FAILURE_EXIT_CODE
}

function evaluate(name: string): number {
  const skillFolder = path.join(SKILLS_FOLDER, name)
  const missing = missingParts(skillFolder)
  if (missing.length > NO_DIFFERENCE) {
    console.error(`Not a skill with evals; missing: ${missing.join(', ')}`)
    return USAGE_EXIT_CODE
  }
  mkdirSync(RESULTS_FOLDER, { recursive: true })
  const resultFile = path.join(RESULTS_FOLDER, `${name}.json`)
  return report(resultFile, runEval(skillFolder, resultFile))
}

const [name] = process.argv.slice(NODE_AND_SCRIPT_ARGUMENTS)
if (name === undefined || !SKILL_NAME.test(name)) {
  console.error('Usage: eval-skill.ts <skill name>')
  process.exitCode = USAGE_EXIT_CODE
} else {
  process.exitCode = evaluate(name)
}
