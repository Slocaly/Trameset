import { render, screen, waitFor } from '@testing-library/react'
import { GroupCanvas } from '#src/routes/questions/$groupId/-components/GroupCanvas/GroupCanvas.tsx'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import userEvent from '@testing-library/user-event'

async function changeEverything(user: ReturnType<typeof userEvent.setup>): Promise<void> {
  await user.type(screen.getByRole('textbox', { name: 'Réponse attendue' }), 'A protocol')
  await user.click(screen.getByRole('checkbox', { name: 'Incontournable' }))
  await user.type(screen.getByRole('textbox', { name: 'Question' }), ' And UDP?')
  await user.click(screen.getByRole('button', { name: 'Enregistrer' }))
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull()
  })
}

async function openEditDialog(
  user: ReturnType<typeof userEvent.setup>,
  label: string,
): Promise<void> {
  await user.click(await screen.findByRole('button', { name: `Modifier ${label}` }))
  await screen.findByRole('dialog')
}

describe('editing a node', () => {
  it('saves the question, its expected answer and whether it must be asked', async () => {
    expect.hasAssertions()

    nodeCollection.insert({ createdAt: 1, groupId: 'edit-1', id: 'edit-1-a', text: 'What is TCP?' })
    render(<GroupCanvas group={{ id: 'edit-1', name: 'Networks' }} />)
    const user = userEvent.setup()
    await openEditDialog(user, 'What is TCP?')

    await changeEverything(user)
    await openEditDialog(user, 'What is TCP? And UDP?')

    expect(screen.getByRole('textbox', { name: 'Réponse attendue' })).toHaveProperty(
      'value',
      'A protocol',
    )
    expect(screen.getByRole('checkbox', { checked: true, name: 'Incontournable' })).toBeVisible()
  })

  it('offers only the name of a group', async () => {
    expect.hasAssertions()

    nodeCollection.insert({
      createdAt: 1,
      groupId: 'edit-2',
      id: 'edit-2-a',
      kind: 'group',
      text: 'Transport',
    })
    render(<GroupCanvas group={{ id: 'edit-2', name: 'Networks' }} />)

    await openEditDialog(userEvent.setup(), 'Transport')

    expect(screen.getByRole('textbox', { name: 'Nom du groupe' })).toBeVisible()
    expect(screen.queryByRole('textbox', { name: 'Réponse attendue' })).toBeNull()
  })
})
