import mongoose from "mongoose";

const markSchema = new mongoose.Schema({
    TradeId:{type: mongoose.Schema.Types.ObjectId, ref:'Trade', required: true},
    TraineeId:{type: mongoose.Schema.Types.ObjectId, ref:'Trainee', required: true},
    ModuleName:{type: String, required: true},
    FormativeAssessment:{type: Number, required: true},
    SummativeAssessment:{type: Number, required: true}
});

const Mark = mongoose.model("Mark", markSchema);

export default Mark;