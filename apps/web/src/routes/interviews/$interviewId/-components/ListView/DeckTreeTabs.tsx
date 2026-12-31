import { DeckTree } from './DeckTree.tsx'
import type { DeckTreeProps } from './DeckTree.tsx'
import { InterviewReport } from './InterviewReport.tsx'
import type { JSX } from 'react'
import { Tab } from '@trameset/canut/tab'
import { TabList } from '@trameset/canut/tab-list'
import { TabPanel } from '@trameset/canut/tab-panel'
import { Tabs } from '@trameset/canut/tabs'
import { ToAskList } from './ToAskList.tsx'
import { useQuestionsToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'
import { useTranslation } from 'react-i18next'

export function DeckTreeTabs({
  deck,
  interviewId,
  nodeId,
  nodes,
  onSelect,
  unfolding,
}: DeckTreeProps): JSX.Element {
  const { t } = useTranslation('interviews')
  const questions = useQuestionsToAsk(interviewId, deck.id)
  const asked = questions.filter(({ rating }) => rating !== undefined).length

  return (
    <Tabs defaultValue="tree">
      <TabList aria-label={t('page.toAsk.tabs')}>
        <Tab value="tree">{t('page.list.deckTree')}</Tab>
        <Tab value="toAsk">{t('page.toAsk.tab', { asked, total: questions.length })}</Tab>
        <Tab value="report">{t('page.report.tab')}</Tab>
      </TabList>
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
