import { render, screen } from '@testing-library/react'
import { Form } from '#src/components/Form/Form.tsx'
import { FormField } from './FormField.tsx'
import { Input } from '@trameset/canut/input'
import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import userEvent from '@testing-library/user-event'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const minimumTitleLength = 1
const schema = z.object({ title: z.string().min(minimumTitleLength, 'Title is required') })

interface TestFormProps {
  readonly onValid: (title: string) => void
}

function TestForm({ onValid }: TestFormProps): JSX.Element {
  const form = useForm({ defaultValues: { title: '' }, resolver: zodResolver(schema) })
  const submit = ({ title }: z.infer<typeof schema>): void => {
    onValid(title)
  }

  return (
    <Form form={form} onSubmit={submit}>
      <FormField label="Title" name="title">
        <Input />
      </FormField>
      <button type="submit">Save</button>
    </Form>
  )
}

describe('form field', () => {
  it('submits what the user typed in the labelled input', async () => {
    expect.hasAssertions()

    const onValid = vi.fn<(title: string) => void>()
    render(<TestForm onValid={onValid} />)
    const user = userEvent.setup()

    await user.type(screen.getByRole('textbox', { name: 'Title' }), 'Hello')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await vi.waitFor(() => {
      expect(onValid).toHaveBeenCalledWith('Hello')
    })
  })

  it('shows the validation message on the input and blocks the submit', async () => {
    expect.hasAssertions()

    const onValid = vi.fn<(title: string) => void>()
    render(<TestForm onValid={onValid} />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: 'Save' }))

    await expect(screen.findByRole('alert')).resolves.toBeVisible()
    expect(
      screen.getByRole('textbox', { description: 'Title is required', name: 'Title' }),
    ).toBeVisible()
    expect(onValid).not.toHaveBeenCalled()
  })
})
