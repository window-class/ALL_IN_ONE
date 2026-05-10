import Trainee from "../models/Trainee.js";

export const addTrainee = async (req, res) => {
    try {
     const newTrainee = new Trainee(req.body);
     const {TraineeId} = newTrainee;
     const traineeExist = await Trainee.findOne({TraineeId});
     if(traineeExist){
        return res.status(400).json({msg: "Trainee Id already exist"});
     }   
     const savedOne = await newTrainee.save();
     res.status(201).json(savedOne);
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getAllTrainees = async (req, res) => {
    try {
    const foundData = await Trainee.find();
    if(!foundData || foundData.length==0){
        return res.status(404).json({msg:"No data found from Trainee"})
    }
    res.status(200).json(foundData);    
    } catch (error) {
   res.status(500).json({errMsg: error.message});     
    }
}

export const getTraineeById = async (req, res) => {
    try {
      const {id} = req.params;
      const foundId = await Trainee.findById(id);
    if(!foundId){
        return res.status(404).json({msg:"No Id found here"})
    }
    res.status(200).json(foundId);    
    } catch (error) {
   res.status(500).json({errMsg: error.message});     
    }
}

export const deleteTrainee = async (req, res) => {
    try {
    const {id} = req.params;
    const deleteOne = await Trainee.findByIdAndDelete(id);
    if(!deleteOne){
        res.status(404).json({msg: "Nothing to delete"});
    }    
    res.status(200).json({msg: "deleted well"});
    } catch (error) {
        res.status(500).json({errMsg: error.message});      
    }
}

export const updateTrainee = async (req, res) => {
    try {
        const {id} = req.params;
        const updateOne = await Trainee.findByIdAndUpdate(id, req.body, {new: true});
        if(!updateOne){
            res.status(404).json({msg: "Nothing to update"});
        }    
        res.status(200).json(updateOne);        
    } catch (error) {
res.status(500).json({errMsg: error.message});     
    }
}

