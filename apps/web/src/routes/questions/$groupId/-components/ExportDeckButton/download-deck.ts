import { deckFileSchema, deckFileVersion } from '#src/routes/questions/-db/deck-file.schema.ts'
import type { NodeRecord } from '#src/routes/questions/-db/node.collection.ts'
import type { QuestionGroup } from '#src/routes/questions/-db/question-group.collection.ts'

const charactersForbiddenInFileNames = /[\\/:*?"<>|]/gu

function downloadDeck(group: QuestionGroup, nodes: readonly NodeRecord[]): void {
  const deck = deckFileSchema.parse({ group, nodes, version: deckFileVersion })
  const url = URL.createObjectURL(new Blob([JSON.stringify(deck)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${group.name.replaceAll(charactersForbiddenInFileNames, '-')}.trameset`
  link.click()
  URL.revokeObjectURL(url)
}

export { downloadDeck }
