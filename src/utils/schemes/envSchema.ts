import { z } from 'zod';

const EnvSchema = z.object({
  VITE_CTP_PROJECT_KEY: z.string(),
  VITE_CTP_CLIENT_SECRET: z.string(),
  VITE_CTP_CLIENT_ID: z.string(),
  VITE_CTP_AUTH_URL: z.string().url(),
  VITE_CTP_API_URL: z.string().url(),
});

const parsedEnv = EnvSchema.parse(import.meta.env);

export const ENV = {
  CTP_PROJECT_KEY: parsedEnv.VITE_CTP_PROJECT_KEY,
  CTP_CLIENT_SECRET: parsedEnv.VITE_CTP_CLIENT_SECRET,
  CTP_CLIENT_ID: parsedEnv.VITE_CTP_CLIENT_ID,
  CTP_AUTH_URL: parsedEnv.VITE_CTP_AUTH_URL,
  CTP_API_URL: parsedEnv.VITE_CTP_API_URL,
} as const;
