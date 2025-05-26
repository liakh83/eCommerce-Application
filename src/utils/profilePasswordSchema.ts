import { z } from 'zod';

export const profilePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Field is required')
    .regex(/^\S+$/, 'Password must not contain whitespace')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter (A-Z)')
    .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter (a-z)')
    .regex(/[0-9]/, 'Password must contain at least 1 digit (0-9)')
    .regex(/[!@#$%^&*]/, 'Password must contain at least 1 special character (!@#$%^&*)')
    .min(8, 'Password must contain at least 8 characters'),
  newPassword: z
    .string()
    .min(1, 'Field is required')
    .regex(/^\S+$/, 'Password must not contain whitespace')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter (A-Z)')
    .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter (a-z)')
    .regex(/[0-9]/, 'Password must contain at least 1 digit (0-9)')
    .regex(/[!@#$%^&*]/, 'Password must contain at least 1 special character (!@#$%^&*)')
    .min(8, 'Password must contain at least 8 characters'),
});

export type ProfilePasswordData = z.infer<typeof profilePasswordSchema>;
