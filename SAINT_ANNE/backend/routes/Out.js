import express from 'express'

import { addOut,
         getOut,
         getOutById,
         deleteOut,
         updateOut
 } from '../controllers/OutController.js';

 const Out = express.Router();

 Out.post("/addOut", addOut);
 Out.get("/getOut", getOut);
 Out.get("/getOutById/:id", getOutById);
 Out.delete("/deleteOut/:id", deleteOut);
 Out.put("/updateOut/:id", updateOut);

 export default Out;