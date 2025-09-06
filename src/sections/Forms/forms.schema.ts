import {z} from 'zod'

export const formSchema = z.object({
  name: z.string().min(2, 'Минимум 2 символа'),

  phone: z.string()
    .min(1, 'Введите свой номер телефона')
    .refine((val) => val.replace(/\D/g, '').length >= 11, {message: "Неполный номер телефона"}),

  email: z.string()
    .min(1, 'Введите свой E-mail')
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Неверный формат')
})

export type FormType = z.infer<typeof formSchema>


