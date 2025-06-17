import { z } from 'zod';
import { pricesSchema } from './productSchema';

export const lineItemsSchema = z.object({
  id: z.string(),
  productId: z.string(),
  variant: z.object({
    sku: z.string(),
    images: z.array(z.object({ url: z.string().url() })),
    prices: z.array(pricesSchema),
  }),
  quantity: z.number(),
});

export const oneCartSchema = z.object({
  id: z.string(),
  lineItems: z.array(lineItemsSchema),
  version: z.number(),
  totalPrice: z.object({
    centAmount: z.number(),
  }),
  discountOnTotalPrice: z.object({
    discountedAmount: z.object({
      centAmount: z.number(),
    }),
  }),
});

export const cartsSchema = z.object({
  results: z.array(oneCartSchema),
});

export const cartActionsSchema = z.object({
  action: z.string(),
  code: z.string().optional(),
  productId: z.string().optional(),
  variantId: z.number().optional(),
  quantity: z.number().optional(),
  lineItemId: z.string().optional(),
});

export type lineItems = z.infer<typeof lineItemsSchema>;
export type Carts = z.infer<typeof cartsSchema>;

export type OneCart = z.infer<typeof oneCartSchema>;

export type CartActions = z.infer<typeof cartActionsSchema>;
