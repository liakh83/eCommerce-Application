import { z } from 'zod';
import { emailField, passwordField } from '@schemes/sharedFields';

export const loginSchema = z.object({
  email: emailField,
  password: passwordField,
});

export const SignUpUserSchema = loginSchema.extend({
  token: z.string(),
});

export type SignUpUser = z.infer<typeof SignUpUserSchema>;

export type LoginFormData = z.infer<typeof loginSchema>;
