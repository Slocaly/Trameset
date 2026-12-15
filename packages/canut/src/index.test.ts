import * as canut from './index.ts'
import { describe, expect, expectTypeOf, it } from 'vitest'

type Overrides = 'className' | 'style'

type ExportsAcceptingOverrides = {
  [Name in keyof typeof canut]: (typeof canut)[Name] extends (props: infer Props) => unknown
    ? Overrides & keyof Props extends never
      ? never
      : Name
    : never
}[keyof typeof canut]

describe('canut exports', () => {
  it('accepts no className or style on any component', () => {
    expect.hasAssertions()

    expectTypeOf<ExportsAcceptingOverrides>().toBeNever()

    expect(Object.keys(canut)).toContain('Button')
  })
})
