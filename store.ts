type symbolType = "BTC-PERP";
type sideType = "LONG" | "SHORT";

export interface IUser {
  userId: string;
  availableBalance: number;
  lockedMargin: number;
  totalEquity: number;
  realizedPnl: number;
  positions: IPosition[];
}

interface IPosition {
  symbol: symbolType;
  side: sideType;
  quantity: number;
  averageEntryPrice: number;
  margin: number;
  unrealizedPnl: number;
  liquidationPrice: number;
}

export interface IOrder {
  orderId: string;
  userId: string;
  price: number;
  quantity: number;
}

export const users: IUser[] = [];
export const orderBook: Map<number, { bids: IOrder[]; asks: IOrder[] }> =
  new Map();

export const bids: IOrder[] = [];
export const asks: IOrder[] = [];

export const symbols: string[] = ["BTC-PERP"];

export interface ILiquid {
  userId: string;
  symbol: string;
  reason: string;
}
export interface IPayment {
  userId: string;
  amount: number;
  side: sideType;
}

export const liquidatedPostions: ILiquid[] = [];

export interface IADl {
  userId: string;
  symbol: string;
  reducedQuantity: number;
  bankRuptcyPrice: number;
}
