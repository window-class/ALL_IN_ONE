import express from 'express';
import { createProductOut, 
         getAllProductOut, 
         getProductOutById, 
         deleteProductOut, 
         updateProductOut 
        } from '../controllers/ProductOutCont.js';

const router = express.Router();

router.post("/createProductOut", createProductOut);
router.get("/getAllProductOut", getAllProductOut);
router.get("/getProductOutById/:id", getProductOutById);
router.delete("/deleteProductOut/:id", deleteProductOut);
router.put("/updateProductOut/:id", updateProductOut);

export default router;