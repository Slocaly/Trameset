import type { TFunction } from 'i18next'
import { z } from 'zod'

const minimumTextLength = 1

function createNewQuestionSchema(
  t: TFunction<'questions'>,
): z.ZodObject<{ questionText: z.ZodString }> {
  return z.object({
    questionText: z.string().trim().min(minimumTextLength, t('question.textRequired')),
  })
}

type NewQuestionValues = z.infer<ReturnType<typeof createNewQuestionSchema>>

export { createNewQuestionSchema }
export type { NewQuestionValues }
