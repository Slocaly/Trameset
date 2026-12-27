const THEME_PREFERENCES = ['system', 'light', 'dark'] as const

type ThemePreference = (typeof THEME_PREFERENCES)[number]

const STORAGE_KEY = 'trameset:theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function isThemePreference(value: string | null): value is ThemePreference {
  return THEME_PREFERENCES.some((preference) => preference === value)
}

function readThemePreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY)
  return isThemePreference(stored) ? stored : 'system'
}

function applyThemePreference(preference: ThemePreference): void {
  const dark = preference === 'dark' || (preference === 'system' && matchMedia(DARK_QUERY).matches)
  document.documentElement.dataset['theme'] = dark ? 'dark' : 'light'
}

function saveThemePreference(preference: ThemePreference): void {
  localStorage.setItem(STORAGE_KEY, preference)
  applyThemePreference(preference)
}

function startTheme(): void {
  applyThemePreference(readThemePreference())
  matchMedia(DARK_QUERY).addEventListener('change', () => {
    applyThemePreference(readThemePreference())
  })
}

export {
  THEME_PREFERENCES,
  isThemePreference,
  readThemePreference,
  saveThemePreference,
  startTheme,
}
export type { ThemePreference }
