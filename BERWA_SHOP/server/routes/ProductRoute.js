import express from 'express';
import { createProduct, 
         getProductById, 
         getProducts, 
         deleteProduct, 
         updateProduct 
        } from '../controllers/ProductCont.js';
    
const Route = express.Router();

Route.post("/createProduct", createProduct);
Route.get("/getProducts", getProducts);
Route.get("/getProductById/:id", getProductById);
Route.delete("/deleteProduct/:id", deleteProduct);
Route.put("/updateProduct/:id", updateProduct);

export default Route;