import ProductOut from '../models/ProductOut.js';

export const createProductOut = async(req,res)=>{
    try {
       const newProductOut = new ProductOut(req.body);  
       const savedProduct = await newProductOut.save();
      res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getAllProductOut = async(req, res) =>{
    try {
       const productOutList =await ProductOut.find();
       if(!productOutList || productOutList.length==0){
        res.status(404).json({message: "Product In data not found"});
       }
       res.status(200).json(productOutList); 
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getProductOutById= async(req, res)=>{
    try {
     const {id} = req.params;
     const productOutFound = await ProductOut.findById(id);
     if (!productOutFound) {
        return res.status(404).json({message: "Id not Found"});
     }
     res.status(200).json(productOutFound);   
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const deleteProductOut = async(req, res)=>{
    try {
      const {id}=req.params;
      const deletedProductOut = await ProductOut.findByIdAndDelete(id);
      if (!deletedProductOut) {
        res.status(404).json({message: "Not Found"})
      }
      res.status(200).json({message: "deleted"})  
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const updateProductOut = async(req, res)=>{
    try {
        const {id} = req.params;
        const updatedProductOut = await ProductOut.findByIdAndUpdate(id, req.body, {new: true});
        
        if (!updatedProductOut) {
            return res.status(404).json({message: "Not found"});
        }
        res.status(200).json(updatedProductOut); 
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}