import './index.css'
import { App } from './App.tsx'
import { I18nextProvider } from 'react-i18next'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { i18n } from './i18n/index.ts'
import { router } from './router.ts'

const root = document.querySelector('#root')

if (!root) {
  throw new Error('Missing #root element')
}

createRoot(root).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <App router={router} />
    </I18nextProvider>
  </StrictMode>,
)
