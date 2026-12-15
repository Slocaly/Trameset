import { SelectOption } from './SelectOption.tsx'
import { collectSelectItems } from './Select.items.ts'

describe('collect select items', () => {
  it('reads the value and label of each option, through fragments', () => {
    expect.hasAssertions()

    const items = collectSelectItems(
      <>
        <SelectOption value="a">Alpha</SelectOption>
        <>
          <SelectOption value="b">Beta</SelectOption>
          <SelectOption value="c">Gamma</SelectOption>
        </>
      </>,
    )

    expect(items).toStrictEqual([
      { label: 'Alpha', value: 'a' },
      { label: 'Beta', value: 'b' },
      { label: 'Gamma', value: 'c' },
    ])
  })

  it('ignores text and elements that are not options', () => {
    expect.hasAssertions()

    expect(collectSelectItems(['text', <hr key="rule" />])).toStrictEqual([])
  })
})
