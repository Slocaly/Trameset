import './storybook.css'
import type { Decorator, Preview } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { ThemeProvider } from './theme-provider.tsx'

const THEMES = ['light', 'dark']

const withTheme: Decorator = (Story, { globals }): ReactElement => {
  const { theme } = globals

  return (
    <ThemeProvider theme={String(theme)}>
      <Story />
    </ThemeProvider>
  )
}

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      toolbar: { dynamicTitle: true, icon: 'mirror', items: THEMES, title: 'Theme' },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'centered',
    options: { storySort: { order: ['Introduction'] } },
  },
  tags: ['autodocs'],
}

export default preview
