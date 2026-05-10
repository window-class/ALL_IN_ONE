import mongoose from "mongoose";

const traineeSchema =new mongoose.Schema({
      TraineeId: {type: String, unique: true, required: true},
      TradeId: {type: mongoose.Schema.Types.ObjectId, ref:'Trade', required: true},
      FirstName: {type: String, required: true},
      LastName: {type: String, required: true},
      Gender: {type: String, required: true}
})

const Trainee = mongoose.model("Trainee", traineeSchema);

export default Trainee;