import { render, screen } from '@testing-library/react'
import { Field } from './Field.tsx'
import { Input } from '@trameset/canut/input'

describe('field', () => {
  it('labels its control', () => {
    expect.hasAssertions()

    render(
      <Field label="Candidate name">
        <Input />
      </Field>,
    )

    expect(screen.getByRole('textbox', { name: 'Candidate name' })).toBeDefined()
  })

  it('describes its control with the description', () => {
    expect.hasAssertions()

    render(
      <Field description="As on the CV" label="Candidate name">
        <Input />
      </Field>,
    )
    const description = screen.getByText('As on the CV')

    expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toContain(description.id)
  })

  it('marks the control invalid and shows the error', () => {
    expect.hasAssertions()

    render(
      <Field error="Enter a name" label="Candidate name">
        <Input />
      </Field>,
    )

    expect(
      screen.getByRole('textbox', { name: 'Candidate name' }).getAttribute('aria-invalid'),
    ).toBe('true')
    expect(screen.getByText('Enter a name')).toBeDefined()
  })
})
