import type { TFunction } from 'i18next'
import { z } from 'zod'

const minimumNameLength = 1

function createNewGroupSchema(t: TFunction<'questions'>): z.ZodObject<{ groupName: z.ZodString }> {
  return z.object({
    groupName: z.string().trim().min(minimumNameLength, t('new.nameRequired')),
  })
}

type NewGroupValues = z.infer<ReturnType<typeof createNewGroupSchema>>

export { createNewGroupSchema }
export type { NewGroupValues }
