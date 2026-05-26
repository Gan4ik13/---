import { z } from 'zod'

export const leadSchema = z.object({
  name: z.string().min(2, 'Minimum 2 characters'),
  phone: z.string().min(10, 'Enter phone number'),
  service: z.string().optional(),
  city: z.string().optional(),
  address: z.string().optional(),
  comment: z.string().optional(),
})

export const callbackSchema = z.object({
  phone: z.string().min(10, 'Enter phone number'),
})

export type LeadFormData = z.infer<typeof leadSchema>
export type CallbackFormData = z.infer<typeof callbackSchema>
