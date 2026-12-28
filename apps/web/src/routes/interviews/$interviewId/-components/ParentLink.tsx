import { ArrowUp } from 'lucide-react'
import { Button } from '@trameset/canut/button'
import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

interface ParentLinkProps {
  readonly interviewId: string
  readonly label: string
  readonly nodeId?: string | undefined
}

export function ParentLink({ interviewId, label, nodeId }: ParentLinkProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const parentLink = (
    <Link params={{ interviewId }} search={{ node: nodeId }} to="/interviews/$interviewId" />
  )

  return (
    <div className="flex justify-center">
      <Button as={parentLink} variant="ghost">
        <ArrowUp aria-hidden="true" size={16} />
        {t('page.parent', { label })}
      </Button>
    </div>
  )
}
