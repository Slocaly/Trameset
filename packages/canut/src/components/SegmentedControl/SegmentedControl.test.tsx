import { render, screen } from '@testing-library/react'
import { SegmentedControl } from './SegmentedControl.tsx'
import { SegmentedControlItem } from './SegmentedControlItem.tsx'
import userEvent from '@testing-library/user-event'

const onValueChange = vi.fn<(value: string) => void>()

function renderControl(): void {
  render(
    <SegmentedControl aria-label="Range" defaultValue="week" onValueChange={onValueChange}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
    </SegmentedControl>,
  )
}

describe('segmented control', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('names the group and shows which choice is on', () => {
    expect.hasAssertions()

    renderControl()

    expect(screen.getByRole('group', { name: 'Range' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Week' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Day' }).getAttribute('aria-pressed')).toBe('false')
  })

  it('moves the choice and reports its value', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderControl()
    await user.click(screen.getByRole('button', { name: 'Day' }))

    expect(screen.getByRole('button', { name: 'Day' }).getAttribute('aria-pressed')).toBe('true')
    expect(onValueChange).toHaveBeenCalledWith('day')
  })

  it('keeps one choice on when the chosen one is clicked again', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    renderControl()
    await user.click(screen.getByRole('button', { name: 'Week' }))

    expect(screen.getByRole('button', { name: 'Week' }).getAttribute('aria-pressed')).toBe('true')
    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe('unanswered segmented control', () => {
  it('leaves every choice off until one is picked', () => {
    expect.hasAssertions()

    render(
      <SegmentedControl aria-label="Answer">
        <SegmentedControlItem value="good" variant="success">
          Good
        </SegmentedControlItem>
      </SegmentedControl>,
    )

    expect(screen.getByRole('button', { name: 'Good' }).getAttribute('aria-pressed')).toBe('false')
  })
})
