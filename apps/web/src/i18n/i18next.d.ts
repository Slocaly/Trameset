import type devtools from './fr/devtools.json'
import type interviews from './fr/interviews.json'
import type navigation from './fr/navigation.json'
import type questions from './fr/questions.json'
import type settings from './fr/settings.json'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'navigation'
    resources: {
      devtools: typeof devtools
      interviews: typeof interviews
      navigation: typeof navigation
      questions: typeof questions
      settings: typeof settings
    }
  }
}
