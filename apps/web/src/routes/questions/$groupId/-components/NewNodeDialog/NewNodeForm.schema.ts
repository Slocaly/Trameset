import type { TFunction } from 'i18next'
import { z } from 'zod'

const minimumTextLength = 1

function createNewNodeSchema(t: TFunction<'questions'>): z.ZodObject<{
  kind: z.ZodEnum<{ group: 'group'; question: 'question' }>
  nodeText: z.ZodString
}> {
  return z.object({
    kind: z.enum(['question', 'group']),
    nodeText: z.string().trim().min(minimumTextLength, t('question.textRequired')),
  })
}

type NewNodeValues = z.infer<ReturnType<typeof createNewNodeSchema>>

export { createNewNodeSchema }
export type { NewNodeValues }
