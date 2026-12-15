# Trameset: project plan

Status: draft, waiting for review (2026-12-11)

## Goal

**Product:** a companion app for interviews, starting with tech interviews.

**Way of working:** you write no code. The agent writes, commits and pushes. You review.

## Stack

- **Web:** React SPA (Vite, TypeScript, React Compiler), local-first with TanStack DB
- **Data, first features:** TanStack DB with QueryCollection over a simple backend. A sync engine comes later.
- **Backend:** authentication, validation of user input, later the sync engine
- **Validation:** Zod, with the schemas shared between the app and the backend
- **Layout:** monorepo with pnpm workspaces and Turborepo

```
apps/web         React SPA
apps/api         auth, data API, input validation
packages/shared  data schemas, used for both types and runtime validation
```

## Principle

Instructions only guide an AI. Anything that must be guaranteed is enforced where the agent can't edit it.

| Layer | Tools | Role |
|---|---|---|
| Guide | `AGENTS.md`, skills | Helps the agent get it right |
| Check | Types, lint, tests, local hooks | Fast, deterministic feedback |
| Enforce | GitHub branch rules, CI, your approval | Can't be bypassed by the agent |

## Review gate

### Agent identity

The agent gets its own GitHub App, so it is the PR author and you are the reviewer.

- Allowed: read and write contents, pull requests and workflows; read check results
- Not allowed: administration (it can't change branch rules)

### Rules on `main`

- Changes only through pull requests
- Your approval required on every PR
- A new push cancels an earlier approval
- CI checks must pass
- No force push, no bypass for the agent

### PR size

A PR can change at most **300 lines** (added plus removed, tests included).

- Not counted: `pnpm-lock.yaml`, generated files, and files that are only moved or renamed
- Enforced by a required CI check, and run locally before the agent pushes
- Before coding a larger feature, the agent proposes how to split it into PRs that each work on their own
- Only you can grant an exception, with a label the check accepts only if you added it

### Review loop

Runs locally: an open Claude Code session watches the PR with `.claude/scripts/wait-for-pr.ts`, which polls as the GitHub App every 30 seconds. It is a plain script, so waiting costs no tokens. GitHub's own event stream is not available to app tokens.

1. The agent opens a PR.
2. You approve it or request changes.
3. On a change request, the agent fixes the code **and** adds what prevents the mistake next time: a lint rule if possible, otherwise a line in `AGENTS.md`, otherwise a skill.
4. Once you approve and checks pass, the PR is merged.

GitHub Actions could later run this loop with your laptop closed. Not now, because of the cost of API tokens.

### Later: approve only protected files

This is opt-in: you turn it on when you feel the harness is good enough. The agent never turns it on. From then on, your approval is only required for these, listed in `CODEOWNERS`:

- Dependencies: `package.json` (all of them), `pnpm-lock.yaml`, `pnpm-workspace.yaml`
- Check configs: `tsconfig*.json`, `.oxlintrc*.json`, `.oxfmtrc.json`, `vite.config.ts`, `vitest.config.ts`, `turbo.json`, `knip.json`
- The harness: `.github/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`
- The design system: `packages/canut/`. This one stays protected for good, even when approval is narrowed to protected files. Removing it from `CODEOWNERS` means editing `.github/`, which needs your approval too.
- Sensitive code: authentication, database migrations

## Deterministic checks

One command, `pnpm check`, run locally and in CI. Turborepo runs it across packages and caches what hasn't changed.

| Check | Tool |
|---|---|
| Strictest types | TypeScript, with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and the other strict flags |
| Type-aware lint | oxlint with `oxlint-tsgolint` |
| No escape hatches | Lint rules against `any`, `@ts-ignore`, disable comments, skipped tests |
| No comments | Script, which also rules out `@ts-ignore` and lint-disable comments |
| Import boundaries | `web` can never import from `api` |
| Format | oxfmt |
| Tests | Vitest, later Playwright |
| Dead code and unused dependencies | Knip |
| Supply chain | pnpm minimum release age, trust and install-script restrictions; Dependabot for updates |
| Secrets | GitHub push protection, and gitleaks in CI (the repo is public) |

Hooks run lint after each edit and stop the agent from finishing while `pnpm check` fails.

## Skills

Start with zero.

- **Created** only after the agent fails at the same thing twice, and only if neither a lint rule nor a line in `AGENTS.md` solves it
- **Evaluated** with `pnpm skills:eval <name>`, which wraps `claude plugin eval`: three runs with the skill and three without, a 2 USD ceiling, and a failure unless the skill beats the baseline. A skill is a plugin folder under `.claude/skills/`, because the eval only accepts plugins. It is tied to Claude Code on purpose, for its AI judge and cost ceiling. `docs/HARNESS.md` lists what depends on Claude Code and what does not.
- **Tracked** by Claude Code's own `/skill-doctor`, run with `pnpm skills:report`. It counts every use, whether the agent triggered it or you typed `/name`, and shows the last use and the context cost of each skill. It reads recent session history, so use counts only reach back about a month. I tested that it counts both kinds of use and decided against building a custom log.
- **Deleted** when unused for a month, or when the model does as well without it. A check in `pnpm check` keeps every skill well formed: a manifest, a `SKILL.md` with a matching name and a description, and at least one eval case.

Unrelated global skills and tools are switched off for this project.

## Roadmap

### 1. Gate

- [x] You create the GitHub App (`trameset-agent`) and install it on the repo
- [x] The agent is set up to push and open PRs as the app
- [x] `CODEOWNERS` and a minimal CI workflow, including the PR size check
- [x] Branch rules on `main`

**Done when:** a test PR can't be merged without your approval, including by the agent.

### 2. Checks

- [x] Move to the monorepo layout (pnpm workspaces and Turborepo)
- [x] Add every check above behind `pnpm check`

**Done when:** deliberately bad code fails each check.

### 3. Agent setup

- [x] Short `AGENTS.md`, read by every agent, with `CLAUDE.md` importing it for Claude Code
- [x] Hooks and permissions
- [x] No access to your personal GitHub credentials: your `gh` login is removed, reads go through the bot, and the SSH route is closed
- [ ] Operating system sandbox and a managed-settings file the agent cannot edit. Deferred until there is a feature to protect. It needs a one-time `sudo` install and could break tooling, so it is tried carefully. Until then, the permission rules stop mistakes but not a determined bypass.

**Done when:** the agent can't finish with a failing check or act as you on GitHub. The first part is done. The second is enforced by the missing credentials and your branch rules, and fully only once the sandbox is in.

### 4. Skill loop

- [x] Usage tracking, with `/skill-doctor`
- [x] Eval setup
- [x] Monthly cleanup, in `AGENTS.md`

**Done when:** a skill can be added with a measured score and a usage count.

### 5. Canut, the design system

Built before any feature, so the first screens are made from it. It lives in `packages/canut`.

- **Opinionated:** no component accepts `className` or `style`, so it cannot be overridden. Variants are built with `cva`. There are no layout components for now: the app lays itself out with Tailwind classes that use Canut's tokens.
- **Foundations:** Base UI primitives for accessible behavior, Tailwind for styling, and design tokens as CSS variables with light and dark themes. The look is clean and neutral.
- **Gallery:** Storybook, with an accessibility check on every story.
- **Approval:** every change needs your direct approval, forever.

Order: the rules and protection first, then Tailwind and tokens with a contrast test, then the package with its first components, then Storybook, then the remaining components.

**Done when:** a page made only of Canut components passes the accessibility checks.

### 6. First feature

**Done when:** it is merged through the whole pipeline.

## Still open

- Your code style: start from your skills repo, ideally with one project whose code you like
- Sync engine (not needed for the first features)
- Authentication solution
- Backend framework and hosting
