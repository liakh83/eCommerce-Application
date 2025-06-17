import { z } from 'zod';
import { passwordField } from '@schemes/sharedFields';
import { profileInfoSchema } from '@schemes/profileInfoSchema';
import { addressSchema } from '@schemes/profileAddressSchema';
import { validatePostalCodes } from '@schemes/validatePostalCodes';

const registrationBaseSchema = profileInfoSchema.merge(z.object({ password: passwordField })).merge(addressSchema);

export type RegistrationFormData = z.infer<typeof registrationBaseSchema>;

export const registrationSchema = registrationBaseSchema.superRefine(validatePostalCodes);
