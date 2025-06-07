import { z } from 'zod';

export const profileAddressSchema = z
  .object({
    shippingAddressStreet: z.string().min(1),
    shippingAddressCity: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё\s]+$/, 'The city must not contain any special characters or numbers.'),
    shippingAddressPostalCode: z.string(),
    shippingAddressCountry: z.string(),
    billingAddressStreet: z.string().min(1),
    billingAddressCity: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё\s]+$/, 'The city must not contain any special characters or numbers.'),
    billingAddressPostalCode: z.string(),
    billingAddressCountry: z.string(),
    isShippingAddressDefault: z.boolean(),
    isBillingAddressDefault: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.shippingAddressCountry === 'USA') {
      if (!/^\d{5}$/.test(data.shippingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['shippingAddressPostalCode'],
          message: 'Postal code must follow the format for the USA (e.g., 12345)',
        });
      }
    } else if (data.shippingAddressCountry !== 'USA') {
      if (!/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/.test(data.shippingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['shippingAddressPostalCode'],
          message: 'Postal code must follow the format for Canada (e.g., A1B 2C3)',
        });
      }
    }
  })
  .superRefine((data, ctx) => {
    if (data.billingAddressCountry !== 'USA') {
      if (!/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/.test(data.billingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['billingAddressPostalCode'],
          message: 'Postal code must follow the format for Canada (e.g., A1B 2C3)',
        });
      }
    } else {
      if (!/^\d{5}$/.test(data.billingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['billingAddressPostalCode'],
          message: 'Postal code must follow the format for the USA (e.g., 12345)',
        });
      }
    }
  });

export type profileAddressData = z.infer<typeof profileAddressSchema>;
