import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { Rating } from '#src/routes/interviews/$interviewId/-db/interview-question.collection.ts'
import { saveInterviewQuestion } from '#src/routes/interviews/$interviewId/-db/save-interview-question.ts'
import { useHotkeys } from '@tanstack/react-hotkeys'
import { useNavigate } from '@tanstack/react-router'

const PREVIOUS = -1
const NEXT = 1

interface Shortcuts {
  readonly interviewId: string
  readonly nodeId: string
  readonly siblings: readonly NodeRecord[]
}

function outsideDialogs(action: () => void): (event: KeyboardEvent) => void {
  return (event): void => {
    if (!(event.target instanceof Element && event.target.closest('[role="dialog"]'))) {
      action()
    }
  }
}

function useQuestionShortcuts({ interviewId, nodeId, siblings }: Shortcuts): void {
  const navigate = useNavigate()
  const current = siblings.findIndex(({ id }) => id === nodeId)

  const rate = (rating: Rating) => (): void => {
    saveInterviewQuestion({ interviewId, nodeId }, { rating })
  }

  const move = (sibling: NodeRecord | undefined) => (): void => {
    if (sibling) {
      void navigate({
        params: { interviewId },
        search: { node: sibling.id, view: 'list' },
        to: '/interviews/$interviewId',
      })
    }
  }

  useHotkeys(
    [
      { callback: outsideDialogs(rate('good')), hotkey: '1' },
      { callback: outsideDialogs(rate('average')), hotkey: '2' },
      { callback: outsideDialogs(rate('weak')), hotkey: '3' },
      { callback: outsideDialogs(move(siblings[current + PREVIOUS])), hotkey: 'ArrowLeft' },
      { callback: outsideDialogs(move(siblings[current + NEXT])), hotkey: 'ArrowRight' },
    ],
    { ignoreDefaultPrevented: true, ignoreInputs: true },
  )
}

export { useQuestionShortcuts }
