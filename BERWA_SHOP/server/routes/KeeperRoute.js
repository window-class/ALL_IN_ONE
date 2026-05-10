import express from 'express';
import { createKeeper, 
         getAllKeepers, 
         getKeeperById, 
         deleteKeeper, 
         updateKeeper
        } from '../controllers/KeeperCont.js';

const Router = express.Router();

Router.post("/createKeeper", createKeeper);
Router.get("/getAllKeepers", getAllKeepers);
Router.get("/getKeeperById/:id", getKeeperById);
Router.delete("/deleteKeeper/:id", deleteKeeper);
Router.put("/updateKeeper/:id", updateKeeper);
export default Router;

