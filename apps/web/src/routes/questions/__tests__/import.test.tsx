import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

function deckFile(name: string, question: string): File {
  const deck = {
    group: { createdAt: 1, id: `deck-${name}`, name },
    nodes: [{ createdAt: 1, id: `question-${name}`, text: question }],
    version: 1,
  }

  return new File([JSON.stringify(deck)], 'deck.trameset')
}

async function renderQuestions(): Promise<UserEvent> {
  const history = createMemoryHistory({ initialEntries: ['/questions'] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
  return userEvent.setup()
}

async function importDeck(user: UserEvent, file: File): Promise<void> {
  await user.upload(await screen.findByLabelText('Fichier du paquet'), file)
}

describe('deck import', () => {
  it('adds the deck with its questions', async () => {
    expect.hasAssertions()

    const user = await renderQuestions()
    await importDeck(user, deckFile('Closures', 'What is a closure?'))
    await user.click(await screen.findByRole('link', { name: 'Closures' }))

    await expect(screen.findByText('What is a closure?')).resolves.toBeVisible()
  })

  it('keeps a copy of a deck that was already imported', async () => {
    expect.hasAssertions()

    const user = await renderQuestions()
    await importDeck(user, deckFile('Promises', 'What is a promise?'))
    await importDeck(user, deckFile('Promises', 'What is a promise?'))

    await expect(screen.findByRole('link', { name: 'Promises (copie)' })).resolves.toBeVisible()
  })

  it('refuses a file that is not a deck', async () => {
    expect.hasAssertions()

    const user = await renderQuestions()
    await importDeck(user, new File(['not a deck'], 'notes.trameset'))

    await expect(
      screen.findByText('Ce fichier n’est pas un paquet Trameset valide.'),
    ).resolves.toBeVisible()
  })
})
