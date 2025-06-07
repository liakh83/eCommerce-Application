import { z } from 'zod';

const baseLoginSchema = z.object({
  email: z
    .string()
    .min(1, 'Field is required')
    .regex(/^\S+$/, 'Email address must not contain whitespace')
    .regex(/@/, 'Email address must contain an "@" symbol separating local part and domain name')
    .email('Email address must be properly formatted (e.g., user@example.com)'),
  password: z
    .string()
    .min(1, 'Field is required')
    .regex(/^\S+$/, 'Password must not contain whitespace')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter (A-Z)')
    .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter (a-z)')
    .regex(/[0-9]/, 'Password must contain at least 1 digit (0-9)')
    .regex(/[!@#$%^&*]/, 'Password must contain at least 1 special character (!@#$%^&*)')
    .min(8, 'Password must contain at least 8 characters'),
});

export const loginSchema = baseLoginSchema;

export const SignUpUserSchema = baseLoginSchema.extend({
  token: z.string(),
});

export type SignUpUser = z.infer<typeof SignUpUserSchema>;

export type LoginFormData = z.infer<typeof loginSchema>;
