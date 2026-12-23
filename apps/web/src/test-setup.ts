import { i18n, initialization } from './i18n/index.ts'
import { cleanup } from '@testing-library/react'

beforeEach(async () => {
  await initialization
  await i18n.changeLanguage('fr')
})

afterEach(cleanup)
