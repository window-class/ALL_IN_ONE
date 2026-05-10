import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema({
      TradeId: {type: String, unique: true, required: true},
      TradeName: {type: String, required: true}
})

const Trade = mongoose.model("Trade", tradeSchema);

export default Trade;