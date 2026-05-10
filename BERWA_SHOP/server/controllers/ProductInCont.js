import ProductIn from '../models/ProductIn.js';

export const createProductIn = async (req, res) => {
    try {
        const savedProducts = await ProductIn.insertMany(req.body); 
        res.status(201).json(savedProducts);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
}

export const getAllProductIn = async(req, res) =>{
    try {
       const productInList =await ProductIn.find();
       if(!productInList || productInList.length==0){
        res.status(404).json({message: "Product In data not found"});
       }
       res.status(200).json(productInList); 
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getProductInById= async(req, res)=>{
    try {
     const {id} = req.params;
     const productInFound = await ProductIn.findById(id);
     if (!productInFound) {
        return res.status(404).json({message: "Id not Found"});
     }
     res.status(200).json(productInFound);   
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const deleteProductIn = async(req, res)=>{
    try {
      const {id}=req.params;
      const deletedProductIn = await ProductIn.findByIdAndDelete(id);
      if (!deletedProductIn) {
        res.status(404).json({message: "Not Found"})
      }
      res.status(200).json({message: "deleted"})  
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const updateProductIn = async(req, res)=>{
    try {
        const {id} = req.params;
        const updatedProductIn = await ProductIn.findByIdAndUpdate(id, req.body, {new: true});
        
        if (!updatedProductIn) {
            return res.status(404).json({message: "Not found"});
        }
        res.status(200).json(updatedProductIn); 
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}