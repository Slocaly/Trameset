import type * as button from './button.tsx'
import type * as input from './input.tsx'

type Overrides = 'className' | 'style'

type Exports = (typeof button)[keyof typeof button] | (typeof input)[keyof typeof input]

type AcceptingOverrides<Export> = Export extends (props: infer Props) => unknown
  ? Overrides & keyof Props extends never
    ? never
    : Export
  : never

describe('canut components', () => {
  it('accept no className or style and are all covered by that check', () => {
    expect.hasAssertions()

    expectTypeOf<AcceptingOverrides<Exports>>().toBeNever()

    const components = Object.keys(import.meta.glob(['./*.tsx', '!./*.test.tsx'])).toSorted()

    expect(components).toStrictEqual(['./button.tsx', './input.tsx'])
  })
})
