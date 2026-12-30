import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import { saveInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/save-interview-question.ts'
import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'

const RATINGS: Record<string, string> = { '1': 'good', '2': 'average', '3': 'weak' }

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 }

const IGNORED = 'input, textarea, [contenteditable], [role="dialog"]'

interface Shortcuts {
  readonly interviewId: string
  readonly nodeId: string
  readonly siblings: readonly NodeRecord[]
}

function isTaken(event: KeyboardEvent): boolean {
  const target = event.target instanceof Element ? event.target : undefined
  const modified = event.altKey || event.ctrlKey || event.metaKey

  return event.defaultPrevented || modified || Boolean(target?.closest(IGNORED))
}

function useQuestionShortcuts({ interviewId, nodeId, siblings }: Shortcuts): void {
  const navigate = useNavigate()

  useEffect(() => {
    const press = (event: KeyboardEvent): void => {
      if (isTaken(event)) {
        return
      }

      const rating = RATINGS[event.key]
      const step = STEPS[event.key]
      const current = siblings.findIndex(({ id }) => id === nodeId)
      const sibling = step === undefined ? undefined : siblings[current + step]

      if (rating !== undefined) {
        saveInterviewQuestion({ interviewId, nodeId }, { rating })
      } else if (sibling) {
        void navigate({
          params: { interviewId },
          search: { node: sibling.id, view: 'list' },
          to: '/interviews/$interviewId',
        })
      }
    }

    globalThis.addEventListener('keydown', press)

    return (): void => {
      globalThis.removeEventListener('keydown', press)
    }
  }, [interviewId, navigate, nodeId, siblings])
}

export { useQuestionShortcuts }
