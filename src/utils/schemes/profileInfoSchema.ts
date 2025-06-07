import { z } from 'zod';
export const profileInfoSchema = z.object({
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
});

export type profileInfoData = z.infer<typeof profileInfoSchema>;
