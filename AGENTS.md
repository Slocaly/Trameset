# Trameset

Interview companion app: a local-first React single-page app in a pnpm and Turborepo monorepo. The app lives in `apps/web`.

## Workflow

- Work on a branch, never on `main`. Every change goes through a pull request that the owner reviews and merges. Never merge, approve or enable auto-merge.
- Run every `gh` command and every git command that talks to GitHub (fetch, push, commit) through `node .claude/scripts/as-agent.ts <command>`, so they run as the GitHub App and never as the owner. A bare `gh` is blocked.
- To wait for a review or a merge, run `node .claude/scripts/wait-for-pr.ts <number>` in the background. It prints one line when the state, the reviews or the comments change.
- Keep a pull request under 300 changed lines. Before a larger feature, propose how to split it.
- Run `pnpm check` before pushing. It must pass.
- Start commit messages and pull request titles with one emoji.
- Never print, copy or commit credentials.
- When a review asks for a change, fix it and add what prevents the mistake: a lint rule first, then a line in this file, then a skill.

## Code style

- Write no comments at all, in any file: source, tests, scripts, config and CI workflows. Make names and structure explain the code.

## Testing

- Run tests with happy-dom. Use jsdom only for a test that happy-dom cannot run, and explain why in the pull request.
