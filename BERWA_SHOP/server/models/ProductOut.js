import mongoose from "mongoose";

const productOutSchema = new mongoose.Schema({
        ProductCode:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Products',
            required: true
        },
        Date: {
            type: Date,
            required: true
        },
        Quantity:{
            type: String,
            required: true
        },
        UniquePrice: {
            type: String,
            required: true
        }
})
const ProductOut = mongoose.model("ProductOuts", productOutSchema);

export default ProductOut;

