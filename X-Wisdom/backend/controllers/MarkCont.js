import Mark from '../models/Marks.js';

export const addMark = async (req, res) => {
    try {
      const savedMark = await Mark.insertMany(req.body);
      res.status(201).json(savedMark);  
    } catch (error) {
    res.status(500).json({errMsg: error.message});    
    }
}

export const getAllMarks = async (req, res) => {
    try {
     const foundData = await Mark.find();
     res.status(200).json(foundData);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});       
    }
}

export const getMarkById = async (req, res) => {
    try {
      const {id} = req.params;
      const foundId = await Mark.findById(id);
      res.status(200).json(foundId);  
    } catch (error) {
    res.status(500).json({errMsg: error.message});       
    }
}

export const deleteMark = async (req, res) => {
    try {
    const {id} = req.params;
    const deleteOne = await Mark.findByIdAndDelete(id);
    res.status(200).json({msg:`deleted well ${deleteOne}`});     
    } catch (error) {
    res.status(500).json({errMsg: error.message});        
    }
}

export const updateMark = async (req, res) => {
    try {
        const {id} = req.params;
        const updateOne = await Mark.findByIdAndUpdate(id, req.body, {new: true});
        res.status(200).json(updateOne);     
        } catch (error) {
        res.status(500).json({errMsg: error.message});        
        }  
}