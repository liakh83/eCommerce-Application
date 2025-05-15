import { z } from 'zod';

export const registrationSchema = z
  .object({
    email: z
      .string()
      .min(1)
      .regex(/@/, "Email address must contain an '@' symbol separating local part and domain name.")
      .email('Email address must contain a domain name (e.g., example.com).'),
    firstName: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё]+$/, 'First name must contain only letters (no special characters or numbers).'),
    lastName: z
      .string()
      .min(1)
      .regex(/^[A-Za-zА-Яа-яЁё]+$/, 'Last name must contain only letters (no special characters or numbers).'),
    password: z
      .string()
      .min(1, 'Field is required')
      .regex(/^\S+$/, 'Password must not contain whitespace')
      .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter (A-Z)')
      .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter (a-z)')
      .regex(/[0-9]/, 'Password must contain at least 1 digit (0-9)')
      .regex(/[!@#$%^&*]/, 'Password must contain at least 1 special character (!@#$%^&*)')
      .min(8, 'Password must contain at least 8 characters'),
    dateOfBirth: z.string().refine(
      (date) => {
        const birthday = new Date(date);
        const age = new Date().getFullYear() - birthday.getFullYear();
        return age >= 13;
      },
      {
        message: 'User must be at least 13 years old.',
      },
    ),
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
    isBillingAddressDefault: z.boolean()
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
      console.log('1', data.billingAddressCountry);
      if (!/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/.test(data.billingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['billingAddressPostalCode'],
          message: 'Postal code must follow the format for Canada (e.g., A1B 2C3)',
        });
      }
    } else {
      console.log('2', data.billingAddressCountry);

      if (!/^\d{5}$/.test(data.billingAddressPostalCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['billingAddressPostalCode'],
          message: 'Postal code must follow the format for the USA (e.g., 12345)',
        });
      }
    }
  });
