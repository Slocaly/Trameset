import LanguageDetector from 'i18next-browser-languagedetector'
import { createInstance } from 'i18next'
import { en } from './en.ts'
import { fr } from './fr.ts'
import { initReactI18next } from 'react-i18next'

const i18n = createInstance()

const initialization = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    initAsync: false,
    interpolation: { escapeValue: false },
    resources: { en: { translation: en }, fr: { translation: fr } },
    supportedLngs: ['fr', 'en'],
  })

document.documentElement.lang = i18n.resolvedLanguage ?? 'fr'
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

export { i18n, initialization }
