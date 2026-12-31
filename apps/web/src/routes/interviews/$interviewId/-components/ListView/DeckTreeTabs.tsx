import { DeckTree } from './DeckTree.tsx'
import type { DeckTreeProps } from './DeckTree.tsx'
import { InterviewReport } from './InterviewReport.tsx'
import type { JSX } from 'react'
import { Tab } from '@trameset/canut/tab'
import { TabList } from '@trameset/canut/tab-list'
import { TabPanel } from '@trameset/canut/tab-panel'
import { Tabs } from '@trameset/canut/tabs'
import { ToAskPanel } from './ToAskPanel.tsx'
import { ToAskTab } from './ToAskTab.tsx'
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

  return (
    <Tabs defaultValue="tree">
      <TabList aria-label={t('page.toAsk.tabs')}>
        <Tab value="tree">{t('page.list.deckTree')}</Tab>
        <ToAskTab deckId={deck.id} interviewId={interviewId} />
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
        <ToAskPanel deckId={deck.id} interviewId={interviewId} onSelect={onSelect} />
      </TabPanel>
      <TabPanel value="report">
        <InterviewReport deckId={deck.id} interviewId={interviewId} onSelect={onSelect} />
      </TabPanel>
    </Tabs>
  )
}
