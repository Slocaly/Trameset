import { render, screen } from '@testing-library/react'
import { GroupCanvas } from '#src/components/GroupCanvas/GroupCanvas.tsx'
import type { UserEvent } from '@testing-library/user-event'
import userEvent from '@testing-library/user-event'

async function addQuestion(user: UserEvent, button: string, text: string): Promise<void> {
  await user.click(await screen.findByRole('button', { name: button }))
  await user.type(screen.getByRole('textbox', { name: 'Question' }), text)
  await user.click(screen.getByRole('button', { name: 'Ajouter' }))
}

describe('new question dialog', () => {
  it('adds a question on the side of the group that was chosen', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-2', name: 'Algorithms' }} />)
    const user = userEvent.setup()

    await addQuestion(user, 'Ajouter une question à gauche de Algorithms', 'What is a heap?')
    await addQuestion(user, 'Ajouter une question à droite de Algorithms', 'What is a queue?')

    await expect(screen.findByRole('heading', { name: 'What is a heap?' })).resolves.toBeVisible()
    await expect(screen.findByRole('heading', { name: 'What is a queue?' })).resolves.toBeVisible()
  })

  it('adds a question under another question', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-3', name: 'Databases' }} />)
    const user = userEvent.setup()

    await addQuestion(user, 'Ajouter une question sous Databases', 'What is an index?')
    await addQuestion(user, 'Ajouter une question sous What is an index?', 'When does it hurt?')

    await expect(
      screen.findByRole('heading', { name: 'When does it hurt?' }),
    ).resolves.toBeVisible()
  })

  it('keeps two questions added on the same side apart', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-5', name: 'Security' }} />)
    const user = userEvent.setup()

    await addQuestion(user, 'Ajouter une question à droite de Security', 'What is XSS?')
    await addQuestion(user, 'Ajouter une question à droite de Security', 'What is CSRF?')

    await expect(screen.findByRole('heading', { name: 'What is XSS?' })).resolves.toBeVisible()
    await expect(screen.findByRole('heading', { name: 'What is CSRF?' })).resolves.toBeVisible()
  })
})

describe('new question validation', () => {
  it('asks for a question before adding one', async () => {
    expect.hasAssertions()

    render(<GroupCanvas group={{ id: 'group-4', name: 'Networks' }} />)
    const user = userEvent.setup()

    await user.click(
      await screen.findByRole('button', { name: 'Ajouter une question à droite de Networks' }),
    )
    await user.click(screen.getByRole('button', { name: 'Ajouter' }))

    await expect(screen.findByText('Saisissez une question')).resolves.toBeVisible()
  })
})
