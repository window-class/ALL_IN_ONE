import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
                 ProductCode: {
                    type: String,
                    required: true,
                    unique: true
                 },
                 ProductName: {
                    type: String,
                    required: true
                 }
})
const Product = mongoose.model("Products", productSchema);
export default Product;

