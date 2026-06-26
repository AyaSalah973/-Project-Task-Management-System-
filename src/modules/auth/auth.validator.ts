import { z } from 'zod';


export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(3, 'Name must be at least 3 characters')
      .max(100, 'Name cannot exceed 100 characters'),
    email: z
      .string()
      .email('Invalid email format')
      .max(255, 'Email too long'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(100, 'Password too long'),
  }),
});


export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .email('Invalid email format')
      .max(255, 'Email too long'),
    password: z
      .string()
      .min(1, 'Password is required')
      .max(100, 'Password too long'),
  }),
});


export type RegisterInput = z.infer<typeof registerSchema>['body'];
export type LoginInput = z.infer<typeof loginSchema>['body'];