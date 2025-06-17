import { z } from 'zod';

export const emailField = z
  .string()
  .min(1, 'Field is required')
  .regex(/^\S+$/, 'Email address must not contain whitespace')
  .regex(/@/, 'Email address must contain an "@" symbol separating local part and domain name')
  .email('Email address must be properly formatted (e.g., user@example.com)');

export const passwordField = z
  .string()
  .min(1, 'Field is required')
  .regex(/^\S+$/, 'Password must not contain whitespace')
  .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter (A-Z)')
  .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter (a-z)')
  .regex(/[0-9]/, 'Password must contain at least 1 digit (0-9)')
  .regex(/[!@#$%^&*]/, 'Password must contain at least 1 special character (!@#$%^&*)')
  .min(8, 'Password must contain at least 8 characters');

export const createNameField = (nameLabel: string) =>
  z
    .string()
    .min(1)
    .regex(/^[A-Za-zА-Яа-яЁё]+$/, `${nameLabel} must contain only letters (no special characters or numbers)`);

export const dateOfBirthField = z.string().refine(
  (date) => {
    const birthday = new Date(date);
    const age = new Date().getFullYear() - birthday.getFullYear();
    return age >= 13;
  },
  {
    message: 'User must be at least 13 years old.',
  },
);

export const addressCityField = z
  .string()
  .min(1)
  .regex(/^[A-Za-zА-Яа-яЁё\s]+$/, 'The city must not contain any special characters or numbers.');

export const baseAddressField = {
  shippingAddressStreet: z.string().min(1),
  shippingAddressCity: addressCityField,
  shippingAddressPostalCode: z.string(),
  shippingAddressCountry: z.string(),
  billingAddressStreet: z.string().min(1),
  billingAddressCity: addressCityField,
  billingAddressPostalCode: z.string(),
  billingAddressCountry: z.string(),
  isShippingAddressDefault: z.boolean(),
  isBillingAddressDefault: z.boolean(),
};
