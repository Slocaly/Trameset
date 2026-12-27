import { render, screen } from '@testing-library/react'
import { GroupCanvas } from '#src/components/GroupCanvas/GroupCanvas.tsx'
import type { UserEvent } from '@testing-library/user-event'
import userEvent from '@testing-library/user-event'

async function addQuestion(user: UserEvent, parent: string, text: string): Promise<void> {
  await user.click(
    await screen.findByRole('button', { name: `Ajouter une question sous ${parent}` }),
  )
  await user.type(screen.getByRole('textbox', { name: 'Question' }), text)
  await user.click(screen.getByRole('button', { name: 'Ajouter' }))
}

describe('new question dialog', () => {
  it('adds a question under the group from the root node', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-2', name: 'Algorithms' }} />)

    await addQuestion(userEvent.setup(), 'Algorithms', 'What is a heap?')

    await expect(screen.findByRole('heading', { name: 'What is a heap?' })).resolves.toBeVisible()
  })

  it('adds a question under another question', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-3', name: 'Databases' }} />)
    const user = userEvent.setup()

    await addQuestion(user, 'Databases', 'What is an index?')
    await addQuestion(user, 'What is an index?', 'When does it hurt?')

    await expect(
      screen.findByRole('heading', { name: 'When does it hurt?' }),
    ).resolves.toBeVisible()
  })

  it('asks for a question before adding one', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-4', name: 'Networks' }} />)
    const user = userEvent.setup()

    await user.click(
      await screen.findByRole('button', { name: 'Ajouter une question sous Networks' }),
    )
    await user.click(screen.getByRole('button', { name: 'Ajouter' }))

    await expect(screen.findByText('Saisissez une question')).resolves.toBeVisible()
  })
})
