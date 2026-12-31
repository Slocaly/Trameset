import './index.css'
import { AppDevtools } from './routes/-components/AppDevtools/AppDevtools.tsx'
import { I18nextProvider } from 'react-i18next'
import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { i18n } from './i18n/index.ts'
import { router } from './router.ts'
import { startTheme } from './theme/theme.ts'

startTheme()

const root = document.querySelector('#root')

if (!root) {
  throw new Error('Missing #root element')
}

createRoot(root).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
      <AppDevtools />
    </I18nextProvider>
  </StrictMode>,
)
