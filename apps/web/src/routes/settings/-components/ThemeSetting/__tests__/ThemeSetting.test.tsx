import { render, screen } from '@testing-library/react'
import { ThemeSetting } from '#src/routes/settings/-components/ThemeSetting/ThemeSetting.tsx'
import { startTheme } from '#src/theme/theme.ts'
import userEvent from '@testing-library/user-event'

describe('theme setting', () => {
  beforeEach(() => {
    localStorage.clear()
    startTheme()
  })

  it('follows the system by default', async () => {
    expect.hasAssertions()

    render(<ThemeSetting />)

    await expect(
      screen.findByRole('button', { name: 'Système', pressed: true }),
    ).resolves.toBeVisible()
  })
})

describe('theme setting label', () => {
  it('labels the setting', async () => {
    expect.hasAssertions()

    render(<ThemeSetting />)

    await expect(screen.findByRole('heading', { name: 'Thème' })).resolves.toBeVisible()
  })
})

describe('theme switching', () => {
  beforeEach(() => {
    localStorage.clear()
    startTheme()
  })

  it('switches the app to the dark theme and remembers it', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    const { unmount } = render(<ThemeSetting />)

    await user.click(await screen.findByRole('button', { name: 'Sombre' }))

    expect(document.documentElement.dataset['theme']).toBe('dark')

    unmount()
    render(<ThemeSetting />)

    await expect(
      screen.findByRole('button', { name: 'Sombre', pressed: true }),
    ).resolves.toBeVisible()
  })

  it('switches back to the light theme', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<ThemeSetting />)

    await user.click(await screen.findByRole('button', { name: 'Sombre' }))
    await user.click(await screen.findByRole('button', { name: 'Clair' }))

    expect(document.documentElement.dataset['theme']).toBe('light')
  })
})
