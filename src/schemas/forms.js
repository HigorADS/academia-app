import { z } from 'zod'

const senhaBase = z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')

export const loginSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido.'),
  password: senhaBase,
})

export const registerSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido.'),
  password: senhaBase,
  confirmPassword: senhaBase,
}).refine((data) => data.password === data.confirmPassword, {
  path: ['confirmPassword'],
  message: 'As senhas precisam ser iguais.',
})

export const recordSchema = z.object({
  title: z.string().trim().min(3, 'O título deve ter pelo menos 3 caracteres.').max(80, 'O título pode ter no máximo 80 caracteres.'),
  description: z.string().trim().max(280, 'A descrição pode ter no máximo 280 caracteres.').optional().or(z.literal('')),
})
