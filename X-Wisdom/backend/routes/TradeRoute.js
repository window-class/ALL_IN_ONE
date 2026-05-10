import express from 'express'

import {
  addTrade,
  getAllTrades,
  getTradeById,
  deleteTrade,
  updateTrade
} from '../controllers/TradeCont.js';

const tradeRoute = express.Router();

      tradeRoute.post("/addTrade", addTrade);
      tradeRoute.get("/getAllTrades", getAllTrades);
      tradeRoute.get("/getTradeById/:id", getTradeById);
      tradeRoute.delete("/deleteTrade/:id", deleteTrade);
      tradeRoute.put("/updateTrade/:id", updateTrade);

      export default tradeRoute;