import { getReport } from "../controllers/reportCont.js";
import express from 'express';

const router3 = express.Router();

router3.get("/report", getReport);
export default router3;

// http://localhost:8895/api/report