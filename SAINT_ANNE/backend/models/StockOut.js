//stock_out(Product_Id(FK),Date,Quantity)
import mongoose from "mongoose";

const stockOutSchema = mongoose.Schema({
    ProductId: {type: mongoose.Schema.Types.ObjectId, ref:'Product', required: true},
    Date:{type: String, required: true},
    Quantity:{type: String, required: true}
})

const StockOut = mongoose.model("StockOut", stockOutSchema);
export default StockOut;