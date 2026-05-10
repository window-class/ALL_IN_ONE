import StockOut from "../models/StockOut.js";

export const addOut=async (req, res) => {
    try {
        const insert = await StockOut.insertMany(req.body);
        res.status(201).json(insert);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const getOut=async (req, res) => {
    try {
    const found = await StockOut.find();
    if(!found){
        return res.status(404).json({message:"Not found"});
    }
    res.status(200).json(found);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const getOutById=async (req, res) => {
    try {
        const {id} = req.params;
        const foundId = await StockOut.findById(id);
        if(!foundId){
            return res.status(404).json({message:"no id found"});
        }
        res.status(200).json(foundId);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const deleteOut=async (req, res) => {
    try {
        const {id} = req.params;
        const deleteOne = await StockOut.findByIdAndDelete(id);
        if(!deleteOne){
            return res.status(404).json({message: "nothing to delete"})
        }
        res.status(200).json({message: "some data delete:", deleteOne});
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const updateOut=async (req, res) => {
    try {
        const {id} = req.params;
        const updateOne = await StockOut.findByIdAndUpdate(id, req.body, {new: true});
        if(!updateOne){
            return res.status(404).json({message:"nothing to update"});
        }
        res.status(201).json(updateOne);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}