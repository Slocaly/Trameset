import { eq, useLiveQuery } from '@tanstack/react-db'
import type { Interview } from '#src/routes/interviews/-db/interview.collection.ts'
import type { MindmapGroup } from '#src/routes/-components/Mindmap/mindmap.ts'
import { interviewCollection } from '#src/routes/interviews/-db/interview.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'

interface InterviewResult {
  readonly isLoading: boolean
  readonly result?:
    | { readonly deck?: MindmapGroup | undefined; readonly interview: Interview }
    | undefined
}

function useInterview(interviewId: string): InterviewResult {
  const { data: result, isLoading } = useLiveQuery((query) =>
    query
      .from({ interview: interviewCollection })
      .leftJoin({ deck: questionGroupCollection }, ({ deck, interview }) =>
        eq(interview.deckId, deck.id),
      )
      .where(({ interview }) => eq(interview.id, interviewId))
      .findOne(),
  )

  return { isLoading, result }
}

export { useInterview }
