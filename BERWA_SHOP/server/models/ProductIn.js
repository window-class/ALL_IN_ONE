import mongoose from "mongoose";

const productInSchema = new mongoose.Schema({
        ProductCode:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        Date: {
            type: Date,
            required: true
        },
        Quantity:{
            type: Number,
            required: true
        },
        UniquePrice: {
            type: Number,
            required: true
        }
})
const ProductIn = mongoose.model("ProductIns", productInSchema);

export default ProductIn;

