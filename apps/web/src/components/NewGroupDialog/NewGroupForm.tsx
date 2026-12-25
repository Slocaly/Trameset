import type { JSX, SubmitEvent } from 'react'
import { useCallback, useState } from 'react'
import { Button } from '@trameset/canut/button'
import { Input } from '@trameset/canut/input'
import { groupCollection } from '#src/db/groups.ts'
import { useTranslation } from 'react-i18next'

interface NewGroupFormProps {
  readonly onCreated: () => void
}

export function NewGroupForm({ onCreated }: NewGroupFormProps): JSX.Element {
  const { t: translate } = useTranslation()
  const [name, setName] = useState('')

  const changeName = useCallback((event: { target: { value: string } }): void => {
    setName(event.target.value)
  }, [])

  const create = useCallback(
    (event: SubmitEvent<HTMLFormElement>): void => {
      event.preventDefault()
      groupCollection.insert({
        createdAt: Date.now(),
        id: crypto.randomUUID(),
        name: name.trim(),
      })
      onCreated()
    },
    [name, onCreated],
  )

  return (
    <form className="grid gap-4" onSubmit={create}>
      <Input
        aria-label={translate('pages.questions.new.name')}
        autoComplete="off"
        onChange={changeName}
        pattern=".*\S.*"
        required
        value={name}
      />
      <Button type="submit">{translate('pages.questions.new.submit')}</Button>
    </form>
  )
}
