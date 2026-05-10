import express from 'express'

import { addIn,
         getIn,
         getInById,
         deleteIn,
         updateIn
 } from '../controllers/InController.js';

 const In = express.Router();

 In.post("/addIn", addIn);
 In.get("/getIn", getIn);
 In.get("/getInById/:id", getInById);
 In.delete("/deleteIn/:id", deleteIn);
 In.put("/updateIn/:id", updateIn);

 export default In;