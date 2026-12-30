import type { ChangeEvent, ReactElement } from 'react'
import { render, screen } from '@testing-library/react'
import { useCallback, useState } from 'react'
import { Textarea } from './Textarea.tsx'
import userEvent from '@testing-library/user-event'

function Note(): ReactElement {
  const [value, setValue] = useState('')
  const changeValue = useCallback((event: ChangeEvent<HTMLTextAreaElement>): void => {
    setValue(event.target.value)
  }, [])

  return <Textarea aria-label="Note" onChange={changeValue} value={value} />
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
