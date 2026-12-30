import { render, screen } from '@testing-library/react'
import { Breadcrumb } from './Breadcrumb.tsx'
import { BreadcrumbItem } from './BreadcrumbItem.tsx'
import userEvent from '@testing-library/user-event'

const PATH_WIDTH = 500

describe('breadcrumb', () => {
  it('goes to the chosen level and marks the current one', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(
      <Breadcrumb aria-label="Path">
        <BreadcrumbItem onClick={onClick}>Deck</BreadcrumbItem>
        <BreadcrumbItem aria-current="location">Caching</BreadcrumbItem>
      </Breadcrumb>,
    )
    await user.click(screen.getByRole('button', { name: 'Deck' }))

    expect(screen.getByRole('button', { current: 'location', name: 'Caching' })).toBeDefined()
    expect(onClick).toHaveBeenCalledWith(expect.anything())
  })

  it('scrolls a long path to the current level', () => {
    expect.hasAssertions()

    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(PATH_WIDTH)
    render(
      <Breadcrumb aria-label="Path">
        <BreadcrumbItem aria-current="location">Caching</BreadcrumbItem>
      </Breadcrumb>,
    )

    expect(screen.getByRole('list').scrollLeft).toBe(PATH_WIDTH)
  })
})
