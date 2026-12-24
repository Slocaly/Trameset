import LanguageDetector from 'i18next-browser-languagedetector'
import { createInstance } from 'i18next'
import en from './en.json'
import fr from './fr.json'
import { initReactI18next } from 'react-i18next'

const english: typeof fr = en
const i18n = createInstance()

const initialization = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    initAsync: false,
    interpolation: { escapeValue: false },
    resources: { en: { translation: english }, fr: { translation: fr } },
    supportedLngs: ['fr', 'en'],
  })

document.documentElement.lang = i18n.resolvedLanguage ?? 'fr'
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

export { i18n, initialization }
