import type { DeckFile } from '#src/routes/questions/-db/deck-file.schema.ts'
import { deckFileSchema } from '#src/routes/questions/-db/deck-file.schema.ts'

async function readDeckFile(file: File): Promise<DeckFile | undefined> {
  try {
    return deckFileSchema.safeParse(JSON.parse(await file.text())).data
  } catch {
    return undefined
  }
}

export { readDeckFile }
