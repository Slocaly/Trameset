import { ImportDeck } from '#src/routes/questions/-components/ImportDeck/ImportDeck.tsx'
import type { JSX } from 'react'
import { NewGroupForm } from './NewGroupForm.tsx'
import { Tab } from '@trameset/canut/tab'
import { TabList } from '@trameset/canut/tab-list'
import { TabPanel } from '@trameset/canut/tab-panel'
import { Tabs } from '@trameset/canut/tabs'
import { useTranslation } from 'react-i18next'

interface NewGroupTabsProps {
  readonly onDone: () => void
}

export function NewGroupTabs({ onDone }: NewGroupTabsProps): JSX.Element {
  const { t } = useTranslation('questions')

  return (
    <Tabs defaultValue="create">
      <TabList aria-label={t('new.tabs')}>
        <Tab value="create">{t('new.createTab')}</Tab>
        <Tab value="import">{t('import.tab')}</Tab>
      </TabList>
      <TabPanel value="create">
        <NewGroupForm onCreated={onDone} />
      </TabPanel>
      <TabPanel value="import">
        <ImportDeck onDone={onDone} />
      </TabPanel>
    </Tabs>
  )
}
