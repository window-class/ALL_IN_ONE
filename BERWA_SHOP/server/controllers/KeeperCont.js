import Keeper from '../models/Keeper.js';                                   

export const createKeeper = async(req,res)=>{
    try {
       const newKeeper = new Keeper(req.body);
       const {UserName} = newKeeper;
       const keeperexist = await Keeper.findOne({UserName});
      if(keeperexist){
        return res.status(400).json({message: "User Name already exist."})
      }  
      const savedKeeper = await newKeeper.save();
      res.status(201).json(savedKeeper);
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getAllKeepers = async(req, res)=>{
  try {
        const keeperData=await Keeper.find()
        if(!keeperData || keeperData.length==0){
          return res.status(404).json({message: "Keeper data not found"});
        }
        res.status(200).json(keeperData);
  } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getKeeperById = async(req, res)=>{
  try {
    const {id} = req.params;
    const keeper = await Keeper.findById(id);
    if(!keeper){
      return res.status(404).json({message: "Keeper not found"});
    }
    res.status(200).json(keeper);
  } catch (error) {
    res.status(500).json({errorMessage: error.message});
  }
}

export const deleteKeeper = async(req, res)=>{
    try {
        const {id}=req.params;
        const deletedKeeper = await Keeper.findByIdAndDelete(id);
        if(!deletedKeeper){
            return res.status(404).json({message: "Keeper not found"});
        }
        res.status(200).json({message: "Keeper deleted successfully"});
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const updateKeeper = async(req, res)=>{
    try {
        const {id}=req.params;
        const updatedKeeper = await Keeper.findByIdAndUpdate(id,req.body, {new: true});
        if(!updatedKeeper){
            return res.status(404).json({message: "Keeper not found"});
        }
        res.status(200).json({message: "Keeper deleted successfully"});
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

