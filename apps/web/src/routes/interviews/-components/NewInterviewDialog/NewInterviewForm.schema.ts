import type { TFunction } from 'i18next'
import { z } from 'zod'

const minimumLength = 1

function createNewInterviewSchema(t: TFunction<'interviews'>): z.ZodObject<{
  date: z.ZodString
  deckId: z.ZodString
  intervieweeName: z.ZodString
}> {
  return z.object({
    date: z.string().min(minimumLength, t('new.dateRequired')),
    deckId: z.string().min(minimumLength, t('new.deckRequired')),
    intervieweeName: z.string().trim().min(minimumLength, t('new.intervieweeRequired')),
  })
}

type NewInterviewValues = z.infer<ReturnType<typeof createNewInterviewSchema>>

export { createNewInterviewSchema }
export type { NewInterviewValues }
