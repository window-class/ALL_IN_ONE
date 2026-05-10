import { report } from "../controllers/reportCont.js";
import express from 'express'

const reportRoute = express.Router();
      reportRoute.get("/report", report);

      export default reportRoute;

//Report: http://localhost:8967/jon/report      