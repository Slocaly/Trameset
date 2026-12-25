import { Moon, Sun } from 'lucide-react'
import type { JSX } from 'react'
import { useCallback } from 'react'
import { useTheme } from './use-theme.ts'
import { useTranslation } from 'react-i18next'

export function ThemeToggle(): JSX.Element {
  const { t: translate } = useTranslation()
  const { setTheme, theme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon
  const handleClick = useCallback(() => {
    setTheme(isDark ? 'light' : 'dark')
  }, [isDark, setTheme])

  return (
    <div className="px-3 pt-3">
      <button
        aria-label={translate(isDark ? 'theme.light' : 'theme.dark')}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-muted text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        onClick={handleClick}
        type="button"
      >
        <Icon aria-hidden="true" size={16} />
      </button>
    </div>
  )
}
