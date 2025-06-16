import { z } from 'zod';
import { emailField, createNameField, dateOfBirthField } from '@schemes/sharedFields';

export const profileInfoSchema = z.object({
  email: emailField,
  firstName: createNameField('First name'),
  lastName: createNameField('Last name'),
  dateOfBirth: dateOfBirthField,
});

export type profileInfoData = z.infer<typeof profileInfoSchema>;
