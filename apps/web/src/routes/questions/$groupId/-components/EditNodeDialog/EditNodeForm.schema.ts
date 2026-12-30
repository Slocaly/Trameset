import type { TFunction } from 'i18next'
import { z } from 'zod'

const minimumTextLength = 1

function createEditNodeSchema(t: TFunction<'questions'>): z.ZodObject<{
  expectedAnswer: z.ZodString
  mustAsk: z.ZodBoolean
  nodeText: z.ZodString
}> {
  return z.object({
    expectedAnswer: z.string().trim(),
    mustAsk: z.boolean(),
    nodeText: z.string().trim().min(minimumTextLength, t('question.textRequired')),
  })
}

type EditNodeValues = z.infer<ReturnType<typeof createEditNodeSchema>>

export { createEditNodeSchema }
export type { EditNodeValues }
