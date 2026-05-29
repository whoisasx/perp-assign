import type { IADl, ILiquid, IPayment } from "../store";

export function liquidation(markPrice: number): ILiquid[] {
  return [];
}
export function liquidationFunding(rate: number): {
  payments: IPayment[];
  liquidations: ILiquid[];
} | null {
  return null;
}

export function getADls(): IADl[] {
  return [];
}
