import { render, screen } from '@testing-library/react'
import type { FieldValues } from 'react-hook-form'
import { FormField } from '#src/routes/questions/-components/FormField/FormField.tsx'
import { Input } from '@trameset/canut/input'
import { TestForm } from '#src/routes/questions/-components/FormField/__tests__/TestForm.tsx'
import userEvent from '@testing-library/user-event'
import { z } from 'zod'

const minimumTitleLength = 1
const schema = z.object({ title: z.string().min(minimumTitleLength, 'Title is required') })
const defaultValues = { title: '' }

describe('form field', () => {
  it('submits what the user typed in the labelled input', async () => {
    expect.hasAssertions()

    const onValid = vi.fn<(values: FieldValues) => void>()
    render(
      <TestForm defaultValues={defaultValues} onValid={onValid} schema={schema}>
        <FormField label="Title" name="title">
          <Input />
        </FormField>
      </TestForm>,
    )
    const user = userEvent.setup()

    await user.type(screen.getByRole('textbox', { name: 'Title' }), 'Hello')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await vi.waitFor(() => {
      expect(onValid).toHaveBeenCalledWith({ title: 'Hello' }, expect.anything())
    })
  })

  it('shows the validation message on the input and blocks the submit', async () => {
    expect.hasAssertions()

    const onValid = vi.fn<(values: FieldValues) => void>()
    render(
      <TestForm defaultValues={defaultValues} onValid={onValid} schema={schema}>
        <FormField label="Title" name="title">
          <Input />
        </FormField>
      </TestForm>,
    )
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: 'Save' }))

    await expect(screen.findByRole('alert')).resolves.toBeVisible()
    expect(
      screen.getByRole('textbox', { description: 'Title is required', name: 'Title' }),
    ).toBeVisible()
    expect(onValid).not.toHaveBeenCalled()
  })
})
