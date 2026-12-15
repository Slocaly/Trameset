# What depends on Claude Code

The project is meant to work with any coding agent. Most of the harness does. This page lists what is tied to Claude Code, so a change of tool knows what to replace.

The gate is what keeps the project safe: branch rules, review, CI and `pnpm check`. It does not depend on any agent. If everything under `.claude/` were deleted, the project would still build, lint and merge the same way. The agent would only lose its helpers.

## Not tied to Claude Code

| What | Where |
|---|---|
| Rules for the agent | `AGENTS.md`, an open convention many tools read |
| Branch rules, review and code owners | GitHub settings, `.github/CODEOWNERS` |
| CI and every check | `.github/workflows/`, `.github/scripts/`, `pnpm check` |
| Agent identity as a GitHub App | `.claude/scripts/as-agent.ts`: plain Node, works for any agent that runs shell commands |
| Waiting for a review | `.claude/scripts/wait-for-pr.ts`: plain Node, same |
| Skill files | A `SKILL.md` with a name and a description is a format other tools read too. Their folders differ per tool. |

The two scripts in `.claude/scripts/` are independent of Claude Code and only live there for historical reasons. They would move to a neutral folder if a second tool is used.

## Tied to Claude Code

| What | Where | What another tool needs |
|---|---|---|
| `CLAUDE.md` | One line importing `AGENTS.md`. A check keeps it that way. | Nothing: the tool reads `AGENTS.md` or has its own equivalent |
| Edit hook | `.claude/settings.json`, `.claude/hooks/after-edit.ts` | A hook or editor setting that formats and lints after each edit. Without it, `pnpm check` catches the same problems later. |
| Finish gate | `.claude/settings.json`, `.claude/hooks/before-finish.ts` | A way to stop the agent finishing while `pnpm check` fails. Without it, CI blocks the merge. |
| Permissions | `permissions` in `.claude/settings.json` | The tool's own allow and deny rules. They are advisory anyway, since the branch rules are the real enforcement. |
| Skill layout | `.claude/skills/<name>/` as a plugin: manifest, skill, evals. Checked by `.github/scripts/skills.ts`. | The tool's own skill folder, and a loader for the same skill file |
| Skill evaluation | `pnpm skills:eval`, which wraps `claude plugin eval`. The case and grader file format is Claude's. | Another eval tool, and a translation of the cases |
| Skill usage | `/skill-doctor`, used for the monthly cleanup | The tool's own usage report |
| Cleanup reminder | `.claude/settings.json`, `.claude/hooks/skill-cleanup-reminder.ts` | A session-start message. Without it, the monthly routine relies on someone remembering it. |

## On your machine only, not in the repository

`.claude/settings.local.json` switches off personal skills this project does not use. It is ignored by git.
