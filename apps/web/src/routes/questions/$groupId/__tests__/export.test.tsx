import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { deckFileSchema } from '#src/routes/questions/-db/deck-file.schema.ts'
import { routeTree } from '#src/routeTree.gen.ts'
import userEvent from '@testing-library/user-event'

interface Download {
  readonly content: Blob | MediaSource
  readonly fileName: string
}

function captureDownloads(): Download[] {
  const downloads: Download[] = []
  const createObjectURL = vi.spyOn(URL, 'createObjectURL')
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function click(
    this: HTMLAnchorElement,
  ) {
    const content = createObjectURL.mock.lastCall?.[0]

    if (this.download && content) {
      downloads.push({ content, fileName: this.download })
    }
  })
  return downloads
}

async function openNewGroup(user: UserEvent, name: string): Promise<void> {
  const history = createMemoryHistory({ initialEntries: ['/questions'] })
  const router = createRouter({ history, routeTree })
  await router.load()
  render(<RouterProvider router={router} />)
  await user.click(await screen.findByRole('button', { name: 'Nouveau groupe' }))
  await user.type(screen.getByRole('textbox', { name: 'Nom du groupe' }), name)
  await user.click(screen.getByRole('button', { name: 'Créer' }))
  await user.click(await screen.findByRole('link', { name }))
}

async function readDeckName(content: Blob | MediaSource | undefined): Promise<string> {
  if (!(content instanceof Blob)) {
    throw new TypeError('Nothing was downloaded')
  }

  return deckFileSchema.parse(JSON.parse(await content.text())).group.name
}

describe('deck export', () => {
  it('downloads the group as a .trameset file', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    await openNewGroup(user, 'CI/CD')
    const downloads = captureDownloads()
    await user.click(await screen.findByRole('button', { name: 'Exporter' }))

    expect(downloads.map(({ fileName }) => fileName)).toStrictEqual(['CI-CD.trameset'])
    await expect(readDeckName(downloads[0]?.content)).resolves.toBe('CI/CD')
  })
})
