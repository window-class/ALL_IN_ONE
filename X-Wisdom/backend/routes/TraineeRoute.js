import express from 'express'

import {
  addTrainee,
  getAllTrainees,
  getTraineeById,
  deleteTrainee,
  updateTrainee
} from '../controllers/TraineeCont.js';

const traineeRoute = express.Router();

      traineeRoute.post("/addTrainee", addTrainee);
      traineeRoute.get("/getAllTrainees", getAllTrainees);
      traineeRoute.get("/getTraineeById/:id", getTraineeById);
      traineeRoute.delete("/deleteTrainee/:id", deleteTrainee);
      traineeRoute.put("/updateTrainee/:id", updateTrainee);

      export default traineeRoute;