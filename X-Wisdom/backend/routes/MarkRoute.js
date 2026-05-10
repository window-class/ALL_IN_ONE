import express from 'express'

import {
  addMark,
  getAllMarks,
  getMarkById,
  deleteMark,
  updateMark
} from '../controllers/MarkCont.js';

const markRoute = express.Router();

      markRoute.post("/addMark", addMark);
      markRoute.get("/getAllMarks", getAllMarks);
      markRoute.get("/getMarkById/:id", getMarkById);
      markRoute.delete("/deleteMark/:id", deleteMark);
      markRoute.put("/updateMark/:id", updateMark);

      export default markRoute;