import { asks, bids, orderBook, symbols, type IOrder } from "../store";
import type { createOrderType } from "../zod";

export function placeOrder(data: createOrderType) {}

export function fetchOrderBook(
  symbol: string,
): { bids: IOrder[]; asks: IOrder[] } | null {
  if (!symbols.includes(symbol)) {
    return null;
  }

  return {
    bids,
    asks,
  };
}
