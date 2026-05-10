//Stock_in(Product_Id(FK),Date,Quantity,Unit_Price,Total_Price) 
import mongoose from "mongoose";

const stockInSchema = mongoose.Schema({
    ProductId:{type: mongoose.Schema.Types.ObjectId, ref:'Product', required: true},
    Date:{type: String, required: true},
    Quantity:{type: String, required: true},
    UnitPrice:{type: String, required: true}
})

const StockIn = mongoose.model("StockIn", stockInSchema);
export default StockIn;