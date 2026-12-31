import { DeckTree } from './DeckTree.tsx'
import type { DeckTreeSource } from './use-deck-tree.ts'
import type { JSX } from 'react'
import { Tab } from '@trameset/canut/tab'
import { TabList } from '@trameset/canut/tab-list'
import { TabPanel } from '@trameset/canut/tab-panel'
import { Tabs } from '@trameset/canut/tabs'
import { ToAskList } from './ToAskList.tsx'
import { useQuestionsToAsk } from '#src/routes/interviews/$interviewId/-db/use-questions-to-ask.ts'
import { useTranslation } from 'react-i18next'

interface DeckTreeTabsProps extends DeckTreeSource {
  readonly onSelect?: (() => void) | undefined
}

export function DeckTreeTabs(props: DeckTreeTabsProps): JSX.Element {
  const { deck, interviewId, nodeId, nodes, onSelect, unfolding } = props
  const { t } = useTranslation('interviews')
  const questions = useQuestionsToAsk(interviewId, deck.id)
  const asked = questions.filter(({ rating }) => rating !== undefined).length

  return (
    <Tabs defaultValue="tree">
      <TabList aria-label={t('page.toAsk.tabs')}>
        <Tab value="tree">{t('page.list.deckTree')}</Tab>
        <Tab value="toAsk">{t('page.toAsk.tab', { asked, total: questions.length })}</Tab>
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
    </Tabs>
  )
}
