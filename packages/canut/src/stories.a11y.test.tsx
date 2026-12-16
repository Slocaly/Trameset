import type { ComponentType, ReactElement } from 'react'
import axe from 'axe-core'
import { createElement } from 'react'
import { render } from '@testing-library/react'

type Args = Readonly<Record<string, unknown>>

interface Story {
  readonly args?: Args
  readonly render?: (args: Args) => ReactElement
}

interface StoryModule {
  readonly default: Story & {
    readonly component: ComponentType<Args>
    readonly decorators?: readonly Decorator[]
    readonly title: string
  }
  readonly Playground: Story
}

const OPEN_ON_RENDER = new Set(['Dialog', 'Menu', 'Popover', 'Tooltip'])

type Decorator = (Inner: ComponentType) => ReactElement

function decorate(Inner: ComponentType, decorator: Decorator): ComponentType {
  return (): ReactElement => decorator(Inner)
}

function composeStory({ default: meta, Playground }: StoryModule, extraArgs: Args): ComponentType {
  const args = { ...meta.args, ...Playground.args, ...extraArgs }
  const renderStory = Playground.render ?? meta.render

  function Base(): ReactElement {
    return renderStory ? renderStory(args) : createElement(meta.component, args)
  }

  let Composed: ComponentType = Base

  for (const decorator of meta.decorators ?? []) {
    Composed = decorate(Composed, decorator)
  }

  return Composed
}

const stories = Object.values(
  import.meta.glob<StoryModule>('./components/*/*.stories.tsx', { eager: true }),
).map((storyModule) => {
  const { title } = storyModule.default

  return {
    Story: composeStory(storyModule, OPEN_ON_RENDER.has(title) ? { defaultOpen: true } : {}),
    title,
  }
})

describe('canut stories accessibility', () => {
  it.each(stories)('$title has no violations', async ({ Story }) => {
    expect.hasAssertions()

    render(<Story />)
    const results = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    })

    expect(results.violations).toStrictEqual([])
  })
})
