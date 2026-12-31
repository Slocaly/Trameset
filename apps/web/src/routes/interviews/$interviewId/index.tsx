import { createFileRoute, useParams, useSearch } from '@tanstack/react-router'
import { InterviewHeader } from './-components/InterviewHeader.tsx'
import { InterviewNotFound } from './-components/InterviewNotFound.tsx'
import { InterviewView } from './-components/InterviewView.tsx'
import type { JSX } from 'react'
import { LoadingState } from '@trameset/canut/loading-state'
import { unfoldAncestors } from './-db/unfold-ancestors.ts'
import { useInterview } from './-db/use-interview.ts'
import { useTranslation } from 'react-i18next'

interface InterviewSearch {
  readonly node?: string | undefined
  readonly view?: 'list' | 'map' | undefined
}

function readSearch({ node, view }: Record<string, unknown>): InterviewSearch {
  return {
    node: typeof node === 'string' ? node : undefined,
    view: view === 'list' || view === 'map' ? view : undefined,
  }
}

function InterviewPage(): JSX.Element {
  const { interviewId } = useParams({ from: '/interviews/$interviewId/' })
  const { node: nodeId, view } = useSearch({ from: '/interviews/$interviewId/' })
  const { t } = useTranslation('interviews')
  const { isLoading, result } = useInterview(interviewId)

  if (isLoading) {
    return <LoadingState>{t('loading')}</LoadingState>
  }

  if (!result) {
    return <InterviewNotFound />
  }

  const { deck, interview } = result

  return (
    <div className="relative h-full">
      <div className="absolute top-4 left-4 z-10">
        <InterviewHeader intervieweeName={interview.intervieweeName} />
      </div>
      {deck ? (
        <InterviewView deck={deck} interview={interview} nodeId={nodeId} view={view} />
      ) : (
        <p className="pt-24 text-center text-fg-muted">{t('deckMissing')}</p>
      )}
    </div>
  )
}

export const Route = createFileRoute('/interviews/$interviewId/')({
  component: InterviewPage,
  loader: async ({
    deps,
    params,
  }: {
    deps: { readonly node?: string | undefined }
    params: { readonly interviewId: string }
  }) => {
    await unfoldAncestors(params.interviewId, deps.node)
  },
  loaderDeps: ({ search }: { search: InterviewSearch }) => ({ node: search.node }),
  validateSearch: readSearch,
})
