import Trade from "../models/Trade.js";

export const addTrade = async (req, res) => {
    try {
     const newTrade = new Trade(req.body);
     const {TradeId} = newTrade;
     const tradeExist = await Trade.findOne({TradeId});
     if(tradeExist){
        return res.status(400).json({msg: "Trade Id already exist"});
     }   
     const savedOne = await newTrade.save();
     res.status(201).json(savedOne);
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getAllTrades = async (req, res) => {
    try {
    const foundData = await Trade.find();
    if(!foundData || foundData.length==0){
        return res.status(404).json({msg:"No data found from Trade"})
    }
    res.status(200).json(foundData);    
    } catch (error) {
   res.status(500).json({errMsg: error.message});     
    }
}

export const getTradeById = async (req, res) => {
    try {
      const {id} = req.params;
      const foundId = await Trade.findById(id);
    if(!foundId){
        return res.status(404).json({msg:"No Id found here"})
    }
    res.status(200).json(foundId);    
    } catch (error) {
   res.status(500).json({errMsg: error.message});     
    }
}

export const deleteTrade = async (req, res) => {
    try {
    const {id} = req.params;
    const deleteOne = await Trade.findByIdAndDelete(id);
    if(!deleteOne){
        res.status(404).json({msg: "Nothing to delete"});
    }    
    res.status(200).json({msg: "deleted well"});
    } catch (error) {
        res.status(500).json({errMsg: error.message});      
    }
}

export const updateTrade = async (req, res) => {
    try {
        const {id} = req.params;
        const updateOne = await Trade.findByIdAndUpdate(id, req.body, {new: true});
        if(!updateOne){
            res.status(404).json({msg: "Nothing to update"});
        }    
        res.status(201).json(updateOne);        
    } catch (error) {
res.status(500).json({errMsg: error.message});     
    }
}

