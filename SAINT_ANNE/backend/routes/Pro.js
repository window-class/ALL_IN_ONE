import express from 'express'

import { addProduct,
         getProduct,
         getProductById,
         deleteProduct,
         updateProduct
 } from '../controllers/ProductController.js'

 const pro = express.Router();

 pro.post("/addPro", addProduct);
 pro.get("/getPro", getProduct);
 pro.get("/getProById/:id", getProductById);
 pro.delete("/deletePro/:id", deleteProduct);
 pro.put("/updatePro/:id", updateProduct);

 export default pro;