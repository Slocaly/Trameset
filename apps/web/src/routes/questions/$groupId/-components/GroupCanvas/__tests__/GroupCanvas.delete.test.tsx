import { render, screen, waitFor } from '@testing-library/react'
import { GroupCanvas } from '#src/routes/questions/$groupId/-components/GroupCanvas/GroupCanvas.tsx'
import type { NodeRecord } from '#src/routes/questions/$groupId/-db/node.collection.ts'
import { nodeCollection } from '#src/routes/questions/$groupId/-db/node.collection.ts'
import userEvent from '@testing-library/user-event'

function seed(groupId: string): void {
  const base = { createdAt: 1, groupId, position: { x: 0, y: 0 } } as const
  const questions: NodeRecord[] = [
    { ...base, id: `${groupId}-a`, text: 'Parent question' },
    { ...base, id: `${groupId}-b`, parentId: `${groupId}-a`, text: 'Child question' },
    { ...base, id: `${groupId}-c`, text: 'Other question' },
  ]
  for (const question of questions) {
    nodeCollection.insert(question)
  }
}

describe('deleting a question', () => {
  it('deletes the question and its branch after confirmation', async () => {
    expect.hasAssertions()

    seed('delete-1')
    render(<GroupCanvas group={{ id: 'delete-1', name: 'Databases' }} />)
    const user = userEvent.setup()

    await user.click(
      await screen.findByRole('button', { name: 'Supprimer la question Parent question' }),
    )

    await expect(
      screen.findByText('Cette question et sa sous-question seront supprimées.'),
    ).resolves.toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Supprimer' }))
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'Child question' })).toBeNull()
    })

    expect(screen.queryByRole('heading', { name: 'Parent question' })).toBeNull()
    expect(screen.getByRole('heading', { name: 'Other question' })).toBeVisible()
  })

  it('keeps everything when the deletion is cancelled', async () => {
    expect.hasAssertions()

    seed('delete-2')
    render(<GroupCanvas group={{ id: 'delete-2', name: 'Networks' }} />)
    const user = userEvent.setup()

    await user.click(
      await screen.findByRole('button', { name: 'Supprimer la question Other question' }),
    )
    await user.click(screen.getByRole('button', { name: 'Annuler' }))

    await expect(screen.findByRole('heading', { name: 'Other question' })).resolves.toBeVisible()
    expect(screen.getByRole('heading', { name: 'Child question' })).toBeVisible()
  })
})
