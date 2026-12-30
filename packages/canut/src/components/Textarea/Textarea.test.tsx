import { render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Textarea } from './Textarea.tsx'
import { useState } from 'react'
import userEvent from '@testing-library/user-event'

function Note(): ReactElement {
  const [value, setValue] = useState('')

  return <Textarea aria-label="Note" onValueChange={setValue} value={value} />
}

describe('textarea', () => {
  it('keeps what is typed, line breaks included', async () => {
    expect.hasAssertions()

    const user = userEvent.setup()
    render(<Note />)
    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'Clear{Enter}Concise')

    expect(screen.getByDisplayValue(/Clear\s+Concise/u)).toBeDefined()
  })
})
