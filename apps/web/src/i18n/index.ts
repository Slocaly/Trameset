import LanguageDetector from 'i18next-browser-languagedetector'
import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'

const catalogs = import.meta.glob<{ default: Record<string, unknown> }>('./*/*.json')

async function readCatalog(language: string, namespace: string): Promise<Record<string, unknown>> {
  const load = catalogs[`./${language}/${namespace}.json`]

  if (!load) {
    throw new Error(`Missing translations ${language}/${namespace}`)
  }

  const catalog = await load()
  return catalog.default
}

const lazyCatalogs = { read: readCatalog, type: 'backend' } as const

const i18n = createInstance()

const initialization = i18n
  .use(lazyCatalogs)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    defaultNS: 'navigation',
    fallbackLng: 'fr',
    interpolation: { escapeValue: false },
    ns: ['navigation'],
    supportedLngs: ['fr', 'en'],
  })

document.documentElement.lang = i18n.resolvedLanguage ?? 'fr'
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

export { i18n, initialization }
