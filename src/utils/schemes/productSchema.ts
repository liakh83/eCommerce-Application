import { z } from 'zod';

export const pricesSchema = z.object({
  value: z.object({
    centAmount: z.number(),
  }),
  discounted: z.object({
    value: z.object({
      centAmount: z.number(),
    }),
  }),
});

export const productSchema = z.object({
  id: z.string(),
  masterData: z.object({
    current: z.object({
      masterVariant: z.object({
        sku: z.string(),
        images: z.array(z.object({ url: z.string().url() })),
        prices: z.array(pricesSchema),
      }),
      description: z.record(z.string()).optional(),
    }),
  }),
});

export type Product = z.infer<typeof productSchema>;
