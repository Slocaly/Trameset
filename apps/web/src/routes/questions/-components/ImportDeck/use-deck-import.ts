import type { DeckFile } from '#src/routes/questions/-db/deck-file.schema.ts'
import { nodeCollection } from '#src/routes/questions/-db/node.collection.ts'
import { questionGroupCollection } from '#src/routes/questions/-db/question-group.collection.ts'
import { readDeckFile } from './read-deck-file.ts'
import { saveDeck } from './save-deck.ts'
import { useLiveQuery } from '@tanstack/react-db'
import { useState } from 'react'

type Outcome = { readonly conflict: DeckFile } | 'invalid' | undefined

interface DeckImport {
  readonly importFile: (file: File) => Promise<void>
  readonly isLoading: boolean
  readonly outcome: Outcome
}

function useDeckImport(onImported: () => void): DeckImport {
  const [outcome, setOutcome] = useState<Outcome>()
  const groups = useLiveQuery((query) => query.from({ group: questionGroupCollection }))
  const nodes = useLiveQuery((query) => query.from({ node: nodeCollection }))

  async function importFile(file: File): Promise<void> {
    const deck = await readDeckFile(file)

    if (!deck) {
      setOutcome('invalid')
    } else if (questionGroupCollection.has(deck.group.id)) {
      setOutcome({ conflict: deck })
    } else {
      saveDeck(deck)
      onImported()
    }
  }

  return { importFile, isLoading: groups.isLoading || nodes.isLoading, outcome }
}

export { useDeckImport }
