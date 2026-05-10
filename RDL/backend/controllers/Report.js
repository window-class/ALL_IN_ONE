import Grade from '../models/Grade.js';

export const report = async (req, res) => {
    try {
        const result = await Grade.find()
              .populate("CNI","CNI Fname Lname Gender ExamDate DOB Pnumber");
        const finalResult = result.map(item =>({
            CNI:item.CNI?.CNI,
            Fname:item.CNI?.Fname,
            Lname:item.CNI?.Lname,
            Gender:item.CNI?.Gender,
            DOB: item.CNI?.DOB,
            ExamDate: item.CNI?.ExamDate,
            Pnumber: item.CNI?.Pnumber,

            LEC: item.LEC,
            Marks: item.Marks
    }));

    res.status(200).json(finalResult);
    } catch (error) {
    res.status(500).json({msg: error.message});    
    }
}
