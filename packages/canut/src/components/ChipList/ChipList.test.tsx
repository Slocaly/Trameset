import { render, screen } from '@testing-library/react'
import { ChipList } from './ChipList.tsx'
import { ChipListItem } from './ChipListItem.tsx'
import userEvent from '@testing-library/user-event'

const CHIP_OFFSET = 500

describe('chip list', () => {
  it('goes to the chosen item and marks the current one', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(
      <ChipList aria-label="Questions">
        <ChipListItem onClick={onClick}>Eviction</ChipListItem>
        <ChipListItem aria-current="page">Sharding</ChipListItem>
      </ChipList>,
    )
    await user.click(screen.getByRole('button', { name: 'Eviction' }))

    expect(screen.getByRole('button', { current: 'page', name: 'Sharding' })).toBeDefined()
    expect(onClick).toHaveBeenCalledWith(expect.anything())
  })

  it('scrolls a long list to the current item', () => {
    expect.hasAssertions()

    vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockReturnValue(CHIP_OFFSET)
    render(
      <ChipList aria-label="Questions">
        <ChipListItem aria-current="page">Sharding</ChipListItem>
      </ChipList>,
    )

    expect(screen.getByRole('list', { name: 'Questions' }).scrollLeft).toBe(CHIP_OFFSET)
  })
})
