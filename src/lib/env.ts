import { z } from 'zod';

const envSchema = z.object({
  VITE_API_URL: z.string().default('http://localhost:4000'),
  VITE_API_TOKEN: z.string().default('dev-token'),
});

export const env = envSchema.parse(import.meta.env);
