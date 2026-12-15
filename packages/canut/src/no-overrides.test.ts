import type * as button from './button.tsx'
import type * as checkbox from './checkbox.tsx'
import type * as field from './field.tsx'
import type * as input from './input.tsx'
import type * as radioGroup from './radio-group.tsx'
import type * as select from './select.tsx'
import type * as switchControl from './switch.tsx'

type Overrides = 'className' | 'style'

type Exports =
  | (typeof button)[keyof typeof button]
  | (typeof checkbox)[keyof typeof checkbox]
  | (typeof field)[keyof typeof field]
  | (typeof input)[keyof typeof input]
  | (typeof radioGroup)[keyof typeof radioGroup]
  | (typeof select)[keyof typeof select]
  | (typeof switchControl)[keyof typeof switchControl]

type AcceptingOverrides<Export> = Export extends (props: infer Props) => unknown
  ? Overrides & keyof Props extends never
    ? never
    : Export
  : never

const componentFiles = Object.keys(
  import.meta.glob(['./*.tsx', '!./*.test.tsx', '!./*.stories.tsx']),
).toSorted()

describe('canut components', () => {
  it('accept no className or style and are all covered by that check', () => {
    expect.hasAssertions()

    expectTypeOf<AcceptingOverrides<Exports>>().toBeNever()

    expect(componentFiles).toStrictEqual([
      './button.tsx',
      './checkbox.tsx',
      './field.tsx',
      './input.tsx',
      './radio-group.tsx',
      './select.tsx',
      './switch.tsx',
    ])
  })

  it('each have a story', () => {
    expect.hasAssertions()

    const stories = Object.keys(import.meta.glob('./*.stories.tsx')).toSorted()

    expect(stories).toStrictEqual(
      componentFiles.map((file) => file.replace('.tsx', '.stories.tsx')),
    )
  })

  it('have one Playground story each, with no story per variant', () => {
    expect.hasAssertions()

    const modules = Object.values(
      import.meta.glob<Record<string, unknown>>('./*.stories.tsx', { eager: true }),
    )

    expect(modules.map((storyModule) => Object.keys(storyModule).toSorted())).toStrictEqual(
      modules.map(() => ['Playground', 'default']),
    )
  })
})
