import type { Response, Request } from "express";
import { addUser, getUserDetails } from "./helpers/users";
import {
  createOrderSchema,
  fundingSchema,
  markPriceSchema,
  type fundingType,
  type markPriceType,
} from "./zod";
import { fetchOrderBook, placeOrder } from "./helpers/order";
import { getADls, liquidation, liquidationFunding } from "./helpers/market";
import { IFunds } from "./constants";

export async function getOrderBook(req: Request, res: Response) {
  if (!req.params || !req.params.symbol) {
    return res.status(400).json({
      message: "bad request",
    });
  }

  const { symbol } = req.params;
  if (typeof symbol != "string") {
    return res.status(400).json({
      message: "bad req, invalid params",
    });
  }

  const orderbook = fetchOrderBook(symbol);
  if (!orderbook) {
    return res.status(400).json({
      message: "market not exist",
    });
  }

  return res.status(200).json({
    symbol,
    bids: orderbook.bids,
    asks: orderbook.asks,
  });
}

export async function getUserBalance(req: Request, res: Response) {
  if (!req.params || !req.params.userId) {
    return res.status(400).json({
      message: "bad request",
    });
  }

  const { userId } = req.params;
  if (typeof userId != "string") {
    return res.status(400).json({
      message: "bad req, invalid params",
    });
  }

  const userDetails = getUserDetails(userId);
  if (!userDetails) {
    return res.status(400).json({
      message: "user doesn't exist",
    });
  }

  return res.status(200).json({
    userId: userDetails.userId,
    availableBalance: userDetails.availableBalance,
    lockedMargin: userDetails.lockedMargin,
    totalEquity: userDetails.totalEquity,
    realizePnl: userDetails.realizedPnl,
  });
}

export async function getUserPostions(req: Request, res: Response) {
  if (!req.params || !req.params.userId) {
    return res.status(400).json({
      message: "bad request",
    });
  }

  const { userId } = req.params;
  if (typeof userId != "string") {
    return res.status(400).json({
      message: "bad req, invalid params",
    });
  }

  const userDetails = getUserDetails(userId);
  if (!userDetails) {
    return res.status(400).json({
      message: "user doesn't exist",
    });
  }

  return res.status(200).json({
    userId: userDetails.userId,
    positions: userDetails.positions,
  });
}

export async function resetAll(req: Request, res: Response) {
  res.status(200).json({
    ok: true,
  });
}

export async function createUser(req: Request, res: Response) {
  if (!req.body || !req.body.userId || !req.body.intialBalance) {
    return res.status(400).json({
      message: "bad request, missing req fields",
    });
  }

  const { userId, intialBalance } = req.body;
  if (typeof userId != "string" || typeof intialBalance != "number") {
    return res.status(400).json({
      message: "bad req, invalid inputs",
    });
  }

  addUser(userId, intialBalance);

  return res.status(202).json({
    userId,
  });
}

export async function createOrder(req: Request, res: Response) {
  if (!req.body) {
    return res.status(400).json({
      message: "bad req, body is missing.",
    });
  }

  if (!createOrderSchema.safeParse(req.body).success) {
    return res.status(400).json({
      message: "invalid inputs",
    });
  }

  const response: any = placeOrder(req.body);

  return res.status(200).json({});
}

export async function getMarketPrice(req: Request, res: Response) {
  if (!markPriceSchema.safeParse(req.body).success) {
    return res.status(400).json({
      message: "bad req, missing inputs",
    });
  }

  const body = req.body as markPriceType;
  if (!body.runLiquidation) {
    return res.status(200).json({
      message: "recieved mark price",
    });
  }

  const liquidatedPostions = liquidation(body.markPrice);

  if (liquidatedPostions.length == 0) {
    return res.status(200).json({
      liquidations: [],
    });
  }

  return res.status(200).json({
    symbol: body.symbol,
    marktPrice: body.markPrice,
    liquidations: liquidatedPostions,
  });
}

export async function getFunding(req: Request, res: Response) {
  if (!fundingSchema.safeParse(req.body).success) {
    return res.status(400).json({
      message: "bad req, missing inputs",
    });
  }

  const body = req.body as fundingType;
  if (!body.runLiquidation) {
    return res.status(200).json({
      message: "recieved mark price",
    });
  }

  const liquidatedPostions = liquidationFunding(body.rate);

  return res.status(200).json({
    symbol: body.symbol,
    rate: body.rate,
    payments: liquidatedPostions?.payments ?? [],
    liquidations: liquidatedPostions?.liquidations ?? [],
  });
}

export async function getInsuranceFund(req: Request, res: Response) {
  if (!req.params || !req.params.symbol) {
    return res.status(400).json({
      message: "bad request",
    });
  }

  const { symbol } = req.params;
  if (typeof symbol != "string") {
    return res.status(400).json({
      message: "bad req, invalid params",
    });
  }

  if (symbol !== "BTC-PERP") {
    return res.status(400).json({
      message: "invalid req",
    });
  }

  return res.status(200).json({
    symbol,
    balance: IFunds,
  });
}

export async function getAdlEvents(req: Request, res: Response) {
  const events = getADls();

  return res.status(200).json({
    events,
  });
}
