import Product from '../models/Product.js';

export const createProduct = async(req,res)=>{
    try {
       const newProduct = new Product(req.body);
       const {ProductCode} = newProduct;
       const productExist = await Product.findOne({ProductCode});
      if(productExist){
        return res.status(400).json({message: "Product Code already exist."})
      }  
      const savedProduct = await newProduct.save();
      res.status(201).json({savedProduct});
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getProducts = async(req, res)=>{
  try {
    const productList=await Product.find();
    if(!productList || productList.length==0){
      return res.status(404).json({message: "Products Not Found"});
    }
    res.status(200).json(productList);
  } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const getProductById = async(req, res)=>{
  try {
    const {id} = req.params;
    const productFound = await Product.findById(id);
    if(!productFound){
      return res.status(404).json({message: "Product not found"});
    }
    res.status(200).json(productFound);
  } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
}

export const deleteProduct = async(req, res)=>{
  try {
    const {id}=req.params;
    const deletedProduct=await Product.findByIdAndDelete(id);
    if(!deletedProduct){
      return res.status(404).json({message: "Product Not Found"});
    }
    res.status(200).json({message: "Product Deleted Successfully"});
  } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
  }

export const updateProduct = async(req, res)=>{
    try {
      const {id} = req.params;
      const updatedProduct=await Product.findByIdAndUpdate(id, req.body, {new:true});
      if(!updateProduct){
        res.status(404).json({message: "Product not found"});
      }
      res.status(200).json(updatedProduct);
    } catch (error) {
      res.status(500).json({errorMessage: error.message});
    }
}  

