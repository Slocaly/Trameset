import { i18n, initialization } from './i18n/index.ts'
import { cleanup } from '@testing-library/react'
import { toBeVisible } from '@testing-library/jest-dom/matchers'

expect.extend({ toBeVisible })

class ResizeObserverStub {
  public readonly disconnect = vi.fn<() => void>()
  public readonly observe = vi.fn<() => void>()
  public readonly unobserve = vi.fn<() => void>()
}

beforeEach(async () => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub)
  await initialization
  await i18n.changeLanguage('fr')
})

afterEach(cleanup)
