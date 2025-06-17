import { z } from 'zod';
import { passwordField } from '@schemes/sharedFields';

export const profilePasswordSchema = z.object({
  currentPassword: passwordField,
  newPassword: passwordField,
});

export type ProfilePasswordData = z.infer<typeof profilePasswordSchema>;
