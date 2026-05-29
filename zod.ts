import z, { type TypeOf } from "zod";

export const createOrderSchema = z.object({
  userId: z.string(),
  symbol: z.string(),
  side: z.string(),
  type: z.string(),
  price: z.number(),
  quantity: z.number(),
  leverage: z.number(),
  positionOnly: z.boolean(),
  clientOrderId: z.string().optional(),
});
export type createOrderType = z.infer<typeof createOrderSchema>;

export const markPriceSchema = z.object({
  symbol: z.string(),
  markPrice: z.number(),
  timestamp: z.number(),
  runLiquidation: z.boolean(),
});
export type markPriceType = z.infer<typeof markPriceSchema>;

export const fundingSchema = z.object({
  symbol: z.string(),
  rate: z.number(),
  timestamp: z.number(),
  runLiquidation: z.boolean(),
});
export type fundingType = z.infer<typeof fundingSchema>;
