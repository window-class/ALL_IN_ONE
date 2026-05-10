import StockIn from "../models/StockIn.js";

export const addIn=async (req, res) => {
    try {
        const insert = await StockIn.insertMany(req.body);
        res.status(201).json(insert);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const getIn=async (req, res) => {
    try {
    const found = await StockIn.find();
    if(!found){
        return res.status(404).json({message:"Not found"});
    }
    res.status(200).json(found);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const getInById=async (req, res) => {
    try {
        const {id} = req.params;
        const foundId = await StockIn.findById(id);
        if(!foundId){
            return res.status(404).json({message:"no id found"});
        }
        res.status(200).json(foundId);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const deleteIn=async (req, res) => {
    try {
        const {id} = req.params;
        const deleteOne = await StockIn.findByIdAndDelete(id);
        if(!deleteOne){
            return res.status(404).json({message: "nothing to delete"})
        }
        res.status(200).json({message: "some data delete:", deleteOne});
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}

export const updateIn=async (req, res) => {
    try {
        const {id} = req.params;
        const updateOne = await StockIn.findByIdAndUpdate(id, req.body, {new: true});
        if(!updateOne){
            return res.status(404).json({message:"nothing to update"});
        }
        res.status(201).json(updateOne);
    } catch (error) {
     res.status(500).json({message: error.message});   
    }
}