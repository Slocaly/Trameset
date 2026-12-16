import { render, screen } from '@testing-library/react'
import { Button } from './Button.tsx'
import { createElement } from 'react'
import userEvent from '@testing-library/user-event'

describe('button', () => {
  it('calls onClick when pressed', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(<Button onClick={onClick}>Save</Button>)
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const onClick = vi.fn<() => void>()
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    )
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('styles each variant differently', () => {
    expect.hasAssertions()

    render(
      <>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </>,
    )
    const buttons = screen.getAllByRole('button')
    const classNames = new Set(buttons.map((button) => button.getAttribute('class')))

    expect(classNames.size).toBe(buttons.length)
  })
})

describe('button as an element', () => {
  it('renders the given element with the button content', () => {
    expect.hasAssertions()

    const link = createElement('a', { href: '/interviews' })
    render(<Button as={link}>Interviews</Button>)

    expect(screen.getByRole('link', { name: 'Interviews' }).getAttribute('href')).toBe(
      '/interviews',
    )
  })
})
