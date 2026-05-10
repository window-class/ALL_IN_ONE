import Mark from '../models/Marks.js'

export const report = async (req, res) => {
    try {
     const reportData = await Mark.find()
           .populate("TradeId", "TradeId TradeName")
           .populate("TraineeId", "TraineeId FirstName LastName Gender");
        const result = reportData.map(item =>({
            TradeId: item.TradeId?.TradeId,
            TradeName: item.TradeId?.TradeName,

            TraineeId: item.TraineeId?.TraineeId,
            FirstName: item.TraineeId?.FirstName,
            LastName: item.TraineeId?.LastName,
            Gender: item.TraineeId?.Gender,

            ModuleName: item.ModuleName,
            FormativeAssessment: item.FormativeAssessment,
            SummativeAssessment: item.SummativeAssessment
        }));
    const finalResult = result;
    res.status(200).json(finalResult);       
    } catch (error) {
    res.status(500).json({msg: "Internal server error", error});    
    }
}