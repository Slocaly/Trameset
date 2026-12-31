import type { JSX } from 'react'
import { Tab } from '@trameset/canut/tab'
import { TabList } from '@trameset/canut/tab-list'
import { useTranslation } from 'react-i18next'

interface DeckTreeTabListProps {
  readonly asked: number
  readonly total: number
}

export function DeckTreeTabList({ asked, total }: DeckTreeTabListProps): JSX.Element {
  const { t } = useTranslation('interviews')

  return (
    <TabList aria-label={t('page.toAsk.tabs')}>
      <Tab value="tree">{t('page.list.deckTree')}</Tab>
      <Tab value="toAsk">{t('page.toAsk.tab', { asked, total })}</Tab>
      <Tab value="report">{t('page.report.tab')}</Tab>
    </TabList>
  )
}
