import { render, screen } from '@testing-library/react'
import { Tab } from './Tab.tsx'
import { TabList } from './TabList.tsx'
import { TabPanel } from './TabPanel.tsx'
import { Tabs } from './Tabs.tsx'
import userEvent from '@testing-library/user-event'

const onValueChange = vi.fn<(value: string) => void>()
const list = (
  <TabList aria-label="Interview">
    <Tab value="notes">Notes</Tab>
    <Tab value="ratings">Ratings</Tab>
    <Tab disabled value="debrief">
      Debrief
    </Tab>
  </TabList>
)
const panels = (
  <>
    <TabPanel value="notes">Strong on trade-offs.</TabPanel>
    <TabPanel value="ratings">Four out of five.</TabPanel>
    <TabPanel value="debrief">Not yet.</TabPanel>
  </>
)

describe('tabs', () => {
  it('names the tab list and shows only the panel of the selected tab', () => {
    expect.hasAssertions()

    render(
      <Tabs defaultValue="notes">
        {list}
        {panels}
      </Tabs>,
    )

    expect(screen.getByRole('tablist', { name: 'Interview' })).toBeDefined()
    expect(screen.getByRole('tabpanel', { name: 'Notes' }).textContent).toBe(
      'Strong on trade-offs.',
    )
    expect(screen.queryByText('Four out of five.')).toBeNull()
  })
})

describe('tabs choosing', () => {
  beforeEach(() => {
    onValueChange.mockClear()
  })

  it('shows another panel and reports the value when a tab is chosen', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Tabs defaultValue="notes" onValueChange={onValueChange}>
        {list}
        {panels}
      </Tabs>,
    )
    await user.click(screen.getByRole('tab', { name: 'Ratings' }))

    expect(screen.getByRole('tabpanel', { name: 'Ratings' }).textContent).toBe('Four out of five.')
    expect(onValueChange).toHaveBeenCalledWith('ratings', expect.anything())
  })

  it('does not choose a disabled tab', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(
      <Tabs defaultValue="notes" onValueChange={onValueChange}>
        {list}
        {panels}
      </Tabs>,
    )
    await user.click(screen.getByRole('tab', { name: 'Debrief' }))

    expect(onValueChange).not.toHaveBeenCalled()
  })
})
