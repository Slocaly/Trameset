import { z } from 'zod'

const deckFileVersion = 1
const minimumLength = 1

const requiredText = z.string().min(minimumLength)
const position = z.object({ x: z.number(), y: z.number() })
const nodeKind = z.enum(['group', 'question'])

const deckGroup = z.object({ createdAt: z.number(), id: requiredText, name: requiredText })

const deckNode = z.object({
  createdAt: z.number(),
  id: requiredText,
  kind: nodeKind.optional(),
  parentId: z.string().optional(),
  position: position.optional(),
  text: requiredText,
})

const deckFileSchema = z.object({
  group: deckGroup,
  nodes: z.array(deckNode),
  version: z.literal(deckFileVersion),
})

export { deckFileSchema, deckFileVersion }
