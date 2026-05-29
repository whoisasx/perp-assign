import { MMRate } from "./constants";

export function getLiquidatioPriceLong(entryPrice: number, leverage: number) {
  entryPrice * (1 - 1 / leverage + MMRate);
}
export function getLiquidatioPriceShort(entryPrice: number, leverage: number) {
  entryPrice * (1 + 1 / leverage + MMRate);
}
