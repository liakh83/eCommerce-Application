import { z } from 'zod';
import { baseAddressField } from '@schemes/sharedFields';
import { validatePostalCodes } from '@schemes/validatePostalCodes';

export const addressSchema = z.object(baseAddressField);

export const profileAddressSchema = addressSchema.superRefine(validatePostalCodes);

export type profileAddressData = z.infer<typeof addressSchema>;
