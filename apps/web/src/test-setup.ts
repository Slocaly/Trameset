import { i18n, initialization } from './i18n/index.ts'
import { cleanup } from '@testing-library/react'
import { toBeVisible } from '@testing-library/jest-dom/matchers'

expect.extend({ toBeVisible })

beforeEach(async () => {
  await initialization
  await i18n.changeLanguage('fr')
})

afterEach(cleanup)
