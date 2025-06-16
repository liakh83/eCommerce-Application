import { RefinementCtx, z } from 'zod';
import { RegistrationFormData } from './registrationSchema';

export const validatePostalCodes = (data: Partial<RegistrationFormData>, ctx: RefinementCtx) => {
  if (data.shippingAddressCountry === 'USA') {
    if (!/^\d{5}$/.test(data.shippingAddressPostalCode ?? '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['shippingAddressPostalCode'],
        message: 'Postal code must follow the format for the USA (e.g., 12345)',
      });
    }
  } else if (data.shippingAddressCountry !== 'USA') {
    if (!/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/.test(data.shippingAddressPostalCode ?? '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['shippingAddressPostalCode'],
        message: 'Postal code must follow the format for Canada (e.g., A1B 2C3)',
      });
    }
  }

  if (data.billingAddressCountry !== 'USA') {
    if (!/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/.test(data.billingAddressPostalCode ?? '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['billingAddressPostalCode'],
        message: 'Postal code must follow the format for Canada (e.g., A1B 2C3)',
      });
    }
  } else {
    if (!/^\d{5}$/.test(data.billingAddressPostalCode ?? '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['billingAddressPostalCode'],
        message: 'Postal code must follow the format for the USA (e.g., 12345)',
      });
    }
  }
};
