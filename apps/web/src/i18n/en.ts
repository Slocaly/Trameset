import type { fr } from './fr.ts'

type Catalog<Shape> = {
  -readonly [Key in keyof Shape]: Shape[Key] extends string ? string : Catalog<Shape[Key]>
}

export const en: Catalog<typeof fr> = {
  nav: {
    home: 'Trameset home',
    interviews: 'My interviews',
    label: 'Main navigation',
    questions: 'My questions',
    settings: 'Settings',
  },
  pages: {
    interviews: { title: 'My interviews' },
    questions: { title: 'My questions' },
    settings: { title: 'Settings' },
  },
}
