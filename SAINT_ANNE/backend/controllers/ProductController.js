import Product from "../models/Products.js";

export const addProduct = async (req, res) => {
    try {
       const newProduct = new Product(req.body);
       const {ProductId}=newProduct;
       const productExist = await Product.findOne({ProductId});
       if(productExist){
        return res.status(400).json({message:"Product Id already exist"});
       }
       const saveProduct = await newProduct.save();
       res.status(201).json(saveProduct); 
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getProduct = async (req, res) => {
    try {
        const foundProduct = await Product.find().sort({ProductName: 1});
        if(!foundProduct || foundProduct.length==0){
            return res.status(404).json({message:"Not found"});
        }
        res.status(200).json(foundProduct);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getProductById = async (req, res) => {
    try {
       const {id} = req.params;
       const getId = await Product.findById(id);
       if(!getId){
        res.status(404).json({message:"Id not found"});
       } 
       res.status(200).json(getId);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const deleteProduct = async (req, res) => {
    try {
      const {id}= req.params;
      const deleteId = await Product.findByIdAndDelete(id);
      if(!deleteId){
        res.status(404).json({message:"Nothing to delete"});
      }  
      res.status(200).json({message: "some data deleted:", deleteId});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const updateProduct = async (req, res) => {
    try {
       const {id} = req.params;
       const updateId = await Product.findByIdAndUpdate(id, req.body, {new: true});
       if(!updateId){
        return res.status(404).json({message:"nothing to update"});
       } 
       res.status(201).json(updateId);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}