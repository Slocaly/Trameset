import { DeckTree } from './DeckTree.tsx'
import type { DeckTreeSource } from './use-deck-tree.ts'
import { DeckTreeTabList } from './DeckTreeTabList.tsx'
import { InterviewReport } from './InterviewReport.tsx'
import type { JSX } from 'react'
import { TabPanel } from '@trameset/canut/tab-panel'
import { Tabs } from '@trameset/canut/tabs'
import { ToAskList } from './ToAskList.tsx'
import { useQuestionsToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'

interface DeckTreeTabsProps extends DeckTreeSource {
  readonly onSelect?: (() => void) | undefined
}

export function DeckTreeTabs(props: DeckTreeTabsProps): JSX.Element {
  const { deck, interviewId, nodeId, nodes, onSelect, unfolding } = props
  const questions = useQuestionsToAsk(interviewId, deck.id)
  const asked = questions.filter(({ rating }) => rating !== undefined).length

  return (
    <Tabs defaultValue="tree">
      <DeckTreeTabList asked={asked} total={questions.length} />
      <TabPanel value="tree">
        <DeckTree
          deck={deck}
          interviewId={interviewId}
          nodeId={nodeId}
          nodes={nodes}
          onSelect={onSelect}
          unfolding={unfolding}
        />
      </TabPanel>
      <TabPanel value="toAsk">
        <ToAskList interviewId={interviewId} onSelect={onSelect} questions={questions} />
      </TabPanel>
      <TabPanel value="report">
        <InterviewReport deckId={deck.id} interviewId={interviewId} onSelect={onSelect} />
      </TabPanel>
    </Tabs>
  )
}
