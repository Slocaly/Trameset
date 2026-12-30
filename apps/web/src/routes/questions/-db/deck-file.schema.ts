import { subtreeIds } from './subtree-ids.ts'
import { z } from 'zod'

const deckFileVersion = 1
const minimumLength = 1

const requiredText = z.string().min(minimumLength)
const position = z.object({ x: z.number(), y: z.number() })
const nodeKind = z.enum(['group', 'question'])

const deckGroup = z.object({ createdAt: z.number(), id: requiredText, name: requiredText })

const deckNode = z.object({
  createdAt: z.number(),
  expectedAnswer: z.string().optional(),
  id: requiredText,
  kind: nodeKind.optional(),
  mustAsk: z.boolean().optional(),
  parentId: z.string().optional(),
  position: position.optional(),
  text: requiredText,
})

function isTree(nodes: readonly z.infer<typeof deckNode>[]): boolean {
  if (new Set(nodes.map((node) => node.id)).size !== nodes.length) {
    return false
  }

  const roots = nodes.filter((node) => node.parentId === undefined)

  return roots.flatMap((root) => subtreeIds(nodes, root.id)).length === nodes.length
}

const deckFileSchema = z.object({
  group: deckGroup,
  nodes: z.array(deckNode).refine(isTree),
  version: z.literal(deckFileVersion),
})

type DeckFile = z.infer<typeof deckFileSchema>

export { deckFileSchema, deckFileVersion }
export type { DeckFile }
