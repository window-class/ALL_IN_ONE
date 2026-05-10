import mongoose from 'mongoose';

const keeperSchema = new mongoose.Schema({
    UserName: {
        type: String,
        required: true
    },
    Password: {
        type: String,
        required: true
    }
})
const Keeper = mongoose.model("ShopKeepers", keeperSchema);

export default Keeper;

