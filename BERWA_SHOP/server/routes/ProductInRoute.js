import express from 'express';
import { createProductIn,
         getAllProductIn, 
         getProductInById, 
         deleteProductIn, 
         updateProductIn } from '../controllers/ProductInCont.js';

const Routes = express.Router();

Routes.post("/createProductIn", createProductIn);
Routes.get("/getAllProductIn", getAllProductIn);
Routes.get("/getProductInById/:id", getProductInById);
Routes.delete("/deleteProductIn/:id", deleteProductIn);
Routes.put("/updateProductIn/:id", updateProductIn);
export default Routes;