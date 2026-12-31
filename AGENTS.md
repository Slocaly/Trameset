# Trameset

Interview companion app: a local-first React single-page app in a pnpm and Turborepo monorepo. The app lives in `apps/web`.

## Workflow

- Work on a branch, never on `main`. Every change goes through a pull request that the owner reviews and merges. Never merge, approve or enable auto-merge yourself: `.github/workflows/auto-merge.yml` turns on squash auto-merge for pull requests into `main`, so the owner's approval merges them.
- Run every `gh` command and every git command that talks to GitHub (fetch, push, commit) through `node .claude/scripts/as-agent.ts <command>`, so they run as the GitHub App and never as the owner. A bare `gh` is blocked.
- To wait for a review or a merge, run `node .claude/scripts/wait-for-pr.ts <number>` in the background. It prints one line when the state, the reviews or the comments change.
- Keep a pull request under 300 changed lines. Before a larger feature, propose how to split it.
- Run `pnpm check` before pushing. It must pass.
- Start commit messages and pull request titles with one emoji.
- Never print, copy or commit credentials.
- Do not add a check for something an existing control already guarantees. Name the control that covers it instead.
- Answer every review comment in its own thread with `gh api -X POST repos/<repo>/pulls/<number>/comments/<id>/replies`, never only in a general pull request comment or in the chat.
- When a review asks for a change, fix it and add what prevents the mistake: a lint rule first, then a line in this file, then a skill.

## Skills

- There are none yet. Create one only after failing at the same thing twice, when neither a lint rule nor a line in this file solves it.
- A skill is a plugin folder: `.claude/skills/<name>/` holds `.claude-plugin/plugin.json`, `skills/<name>/SKILL.md` and `evals/`, where each case has a `prompt.md` and a `graders/` folder.
- Every month, run `pnpm skills:report`. Ignore skills that are not in `.claude/skills/`. Delete each project skill with no use in the last 30 days, and re-run `pnpm skills:eval <name>` on the others. Delete any that no longer beat the baseline. Then run `pnpm skills:cleaned`; a reminder appears at the start of a session once a month has passed.
- Run `pnpm skills:eval <name>`. It fails unless the skill beats the same run without it. It uses your plan's usage, with a ceiling of 2 USD of list price. It is tied to Claude Code; `docs/HARNESS.md` lists everything that is.

## Canut

Canut is the design system. It lives in `packages/canut`, as the package `@trameset/canut`.

- Every change under `packages/canut` needs the owner's direct approval, permanently. Never remove it from `.github/CODEOWNERS`.
- Canut cannot be overridden. No component accepts a `className` or `style` prop.
- Canut has no layout components, such as a grid or flex container, for now. `apps/web` lays itself out with Tailwind classes that use Canut's tokens.
- Variants are built with cva and exposed as a `variant` prop, never as a boolean such as `destructive`. Components are styled with Tailwind from Canut's own tokens, on top of Base UI primitives.
- Each component lives in its own folder, `src/components/<Name>/`, in PascalCase: `<Name>.tsx`, `<Name>.styles.ts`, `<Name>.test.tsx` and `<Name>.stories.tsx`. The parts of a component that only it uses sit in the same folder. A style is never shared between components: each keeps its own in its `<Name>.styles.ts`, even when two look the same.
- Compose as much as possible: a component that holds a list takes its items as children, such as `<Menu><MenuItem>Rename</MenuItem></Menu>`, never an array prop such as `options` or `actions`. Each item is a public component with its own `exports` entry. The one exception is Select, which takes an `options` array because a closed select can only show the label of its chosen option when it has the list.
- A part that only one component uses and that is rendered once is written inside that component, not in a file of its own. When lint's JSX depth limit is in the way, put the JSX in a variable above the `return`.
- Storybook is the gallery. Every component has exactly one story, named `Playground`, with controls for its variants and states. Never add a story per variant.
- A story that needs children writes them in a `render` function, never in `args`, so that the code shown in the docs is the JSX a developer would write and not a fragment.
- Keep Tailwind class strings and cva definitions in a `<Name>.styles.ts` file next to the component, never in the component file. Export one named constant per element, such as `checkboxStyles` and `checkboxIndicatorStyles`, never one object holding several.
- A new component keeps no state its parent can hold: it takes `value` and `onValueChange` as required props, never a `defaultValue`. The text fields, Input and Textarea, take the optional native `value` and `onChange` instead, so they sit directly inside `FormField`.
- A component that only works inside another is named after it, such as `ChipListItem` in `ChipList`. A bare name such as `Chip` is kept for a component that stands alone.
- Canut has no barrel file. Import each component by its own path, such as `@trameset/canut/button`, and add a line to the package's `exports` for each new component.

## Web app

- Routing is file-based with TanStack Router, and `apps/web/src/routes` holds everything a route uses. Every route is a folder with an `index.tsx` holding its page component, never a `$id.tsx` or `name.tsx` file. What a route uses lives in its private `-components/` and `-db/` folders next to its `index.tsx`. What two routes share lives in those folders at their closest common parent route. Only app bootstrap (`main.tsx`, `router.ts`, `i18n`, `theme`, `index.css`) stays outside `routes`. `routeTree.gen.ts` is generated and committed: never edit it.
- In `apps/web`, split a component into files instead of holding JSX in variables above the `return`; lint's `web/no-jsx-variable` rule, in `lint/`, checks it. Several components in one file are not a fix for lint's JSX depth limit.
- In `apps/web`, adapt a layout to the screen size with Tailwind breakpoints, never `matchMedia` or a hook. When a component takes the difference as a prop, render it once per size and hide one with CSS.
- Never wrap a call to a library's imperative method, such as React Flow's `fitView`, in a transition to satisfy lint: it can hold back the update the call waits for. Check such a call in a real browser.
- Read a filtered or ordered set of records with a TanStack DB live query, not by filtering a loaded array in a component.
- Keyboard shortcuts use `@tanstack/react-hotkeys`; lint's `web/no-key-listener` rule checks it.
- In `apps/web`, import across folders with `#src/...`, never with `../`.
- An accessible name says what the element is, never how or where it is displayed: no "mobile" or "desktop" in it.
- Write the items of a Canut list as JSX, one `<Item>` after another, never with `.map` over a constant array, and give each icon its own component file instead of a lookup of paths.
- Name a component after what the user sees in it, in the app's words, such as `DeckTree` or `CurrentLevel`, never a generic word such as `Outline` or `NodeView`.
- Write a `t(...)` call where its text goes, not in a variable above.
- When a type, a field or a component starts serving more than one kind of thing, rename it after the general concept in the same change, such as `node` and not `question` once groups are nodes too.
- Do not create a component whose only job is to wrap one `FormField` and its control. Put the `FormField` in the form or fields component that uses it.
- Do not create a component that only arranges Canut parts and is rendered once, such as a tab list: write it in the component that uses it, and split elsewhere when a lint limit is in the way.
- Build a translation key from its value with a template string, such as ``t(`page.rating.${rating}`)``, after narrowing the value's type, never through a lookup map.
- Do not create a component that only renders one item of a list by passing its props to Canut components. Write the item in the list component.
- Name a variable or a prop after what it holds, never `data`: use the name of the thing, such as `label` or `groupId`. A name a library imposes is fine, and you can rename it when you destructure it.
- Name each TanStack DB collection after its domain, such as `questionGroupCollection`, in a `-db/` folder, as `<domain>.collection.ts`, at the route that owns it. Whoever reads a collection handles its loading state, so a local collection can become a remote one without touching the components.
- A field has a visible `<label>`, never only an `aria-label`.
- Every form uses react-hook-form with a zod schema through `zodResolver`: `<Form form onSubmit>` wraps `<FormField label name>`, which registers its Canut control. Never hold form values in `useState`.
- Translations live in `apps/web/src/i18n/<language>/<domain>.json`, one file per domain, loaded on demand. A component calls `useTranslation("<domain>")` and uses `t` as it comes, never renamed. Every visible string goes through them.

## Code style

- Write no comments at all, in any file: source, tests, scripts, config and CI workflows. Make names and structure explain the code.

## Testing

- A test lives in an `__tests__/` folder next to the file it tests, and imports that file with `#src/...`. Test helpers sit in the same `__tests__/` folder.
- Do not write a test helper that only returns its arguments as an object. Write the objects where they are used.
- Run tests with happy-dom. Use jsdom only for a test that happy-dom cannot run, and explain why in the pull request.
- A test file named `*.a11y.test.tsx` runs in jsdom, the others in happy-dom. `src/stories.a11y.test.tsx` renders the `Playground` story of every Canut component and fails on any axe violation, so a new story is checked without a line to add. It cannot check color contrast, which needs a real browser: the theme test covers the token pairs.
- Vitest globals are on: never import `describe`, `it`, `expect` or `vi` from `vitest`. Use `userEvent`, never `fireEvent`.
- A test checks what the user sees, never where the data is stored.
- In `apps/web`, assert visibility with `toBeVisible()`, never `toBeDefined()`.
- Query by role, label or text. Never reach into the DOM with `container` or `querySelector`. Do not test that a variant has different classes: a test must check something a user can see or do.
