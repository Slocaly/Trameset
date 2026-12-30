import { render, screen } from '@testing-library/react'
import { Chip } from './Chip.tsx'
import { ChipRow } from './ChipRow.tsx'
import userEvent from '@testing-library/user-event'

const CHIP_OFFSET = 500

describe('chip row', () => {
  it('goes to the chosen chip and marks the current one', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(
      <ChipRow aria-label="Questions">
        <Chip onClick={onClick}>Eviction</Chip>
        <Chip aria-current="page">Sharding</Chip>
      </ChipRow>,
    )
    await user.click(screen.getByRole('button', { name: 'Eviction' }))

    expect(screen.getByRole('button', { current: 'page', name: 'Sharding' })).toBeDefined()
    expect(onClick).toHaveBeenCalledWith(expect.anything())
  })

  it('scrolls a long row to the current chip', () => {
    expect.hasAssertions()

    vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockReturnValue(CHIP_OFFSET)
    render(
      <ChipRow aria-label="Questions">
        <Chip aria-current="page">Sharding</Chip>
      </ChipRow>,
    )

    expect(screen.getByRole('list', { name: 'Questions' }).scrollLeft).toBe(CHIP_OFFSET)
  })
})
