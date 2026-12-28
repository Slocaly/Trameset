import { render, screen } from '@testing-library/react'
import { NewNodeDialog } from '#src/routes/questions/$groupId/-components/NewNodeDialog/NewNodeDialog.tsx'
import userEvent from '@testing-library/user-event'

const drop = {
  groupId: 'group-1',
  parentId: undefined,
  parentLabel: 'Databases',
  position: { x: 400, y: 0 },
} as const

describe('dropped question dialog', () => {
  it('names the question it hangs from', async () => {
    expect.hasAssertions()

    render(<NewNodeDialog drop={drop} onClose={vi.fn<() => void>()} />)

    await expect(
      screen.findByRole('dialog', { name: 'Nouveau nœud sous « Databases »' }),
    ).resolves.toBeVisible()
  })

  it('closes once a question is added', async () => {
    expect.hasAssertions()

    const onClose = vi.fn<() => void>()
    render(<NewNodeDialog drop={drop} onClose={onClose} />)
    const user = userEvent.setup()

    await user.type(await screen.findByRole('textbox', { name: 'Question' }), 'What is an index?')
    await user.click(screen.getByRole('button', { name: 'Ajouter' }))

    expect(onClose).toHaveBeenCalledWith()
  })

  it('asks for a question before adding one', async () => {
    expect.hasAssertions()

    render(<NewNodeDialog drop={drop} onClose={vi.fn<() => void>()} />)
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Ajouter' }))

    await expect(screen.findByText('Saisissez une question')).resolves.toBeVisible()
  })
})

describe('dropped group node', () => {
  it('asks for a group name once Groupe is chosen', async () => {
    expect.hasAssertions()

    render(<NewNodeDialog drop={drop} onClose={vi.fn<() => void>()} />)
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Groupe' }))

    await expect(screen.findByRole('textbox', { name: 'Nom du groupe' })).resolves.toBeVisible()
  })
})
