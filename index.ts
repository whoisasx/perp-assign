import express from "express";
import {
  createOrder,
  createUser,
  getAdlEvents,
  getFunding,
  getInsuranceFund,
  getMarketPrice,
  getOrderBook,
  getUserBalance,
  getUserPostions,
  resetAll,
} from "./handlers";

const app = express();
app.use(express.json());

const PORT = 3000;

app.get("/api", async (req, res) => {
  res.json({
    status: "healthy",
  });
});

app.get("/api/orderbook/:symbol", getOrderBook); //done
app.get("/api/users/:userId/balance", getUserBalance); //done
app.get("/api/users/:userId/positions", getUserPostions); //done

app.post("/api/reset", resetAll); //done

app.post("/api/users", createUser); //done
app.post("/api/orders", createOrder);

app.post("/api/mark-price", getMarketPrice);
app.post("/api/funding", getFunding);

app.get("/api/insurance-fund/:symbol", getInsuranceFund);
app.get("/api/adl-events", getAdlEvents);

app.listen(PORT, () => {
  console.log(`server is listening on ${PORT}`);
});
