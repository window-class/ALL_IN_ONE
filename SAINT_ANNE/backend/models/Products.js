//Products(ProductId(PK), Product_Name)
import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    ProductId:{type: String, unique: true, required: true},
    ProductName:{type: String, required: true}
})

const Product = mongoose.model("Product", productSchema);
export default Product;