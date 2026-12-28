import { copyDeck, saveDeck } from './save-deck.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { readDeckFile } from './read-deck-file.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface DeckImport {
  readonly dismiss: () => void
  readonly importFile: (file: File) => Promise<void>
  readonly isInvalid: boolean
  readonly isLoading: boolean
}

function useDeckImport(): DeckImport {
  const { t } = useTranslation('questions')
  const [isInvalid, setIsInvalid] = useState(false)
  const groups = useLiveQuery((query) => query.from({ group: questionGroupCollection }))
  const nodes = useLiveQuery((query) => query.from({ node: nodeCollection }))

  function dismiss(): void {
    setIsInvalid(false)
  }

  async function importFile(file: File): Promise<void> {
    const deck = await readDeckFile(file)

    if (!deck) {
      setIsInvalid(true)
    } else if (questionGroupCollection.has(deck.group.id)) {
      saveDeck(copyDeck(deck, t('import.copyName', { name: deck.group.name })))
    } else {
      saveDeck(deck)
    }
  }

  return { dismiss, importFile, isInvalid, isLoading: groups.isLoading || nodes.isLoading }
}

export { useDeckImport }
