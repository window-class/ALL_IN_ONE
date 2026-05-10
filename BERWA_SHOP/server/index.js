import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import Route from './routes/ProductRoute.js';
import Router from './routes/KeeperRoute.js';
import Routes from './routes/ProductInRoute.js';
import router from './routes/ProductOutRoute.js';
import userRoute from './routes/userRoute.js';

import authRoutes from './routes/auth.js';
 

 const app=express();
 dotenv.config();
 app.use(express.json());
 app.use(cors());

 app.use('/api/auth', authRoutes);


const port = process.env.PORT || 8080;
const MONGOURI = process.env.MONGOURI || "mongodb://localhost:27017/"; 

app.use("/api", Route);//Product Route
app.use("/api", Router);//Keeper Route
app.use("/api", Routes);//ProductIn Route
app.use("/api", router);//ProductOut Route
app.use("/api", userRoute); //Get Users


mongoose.connect(MONGOURI)
        .then(()=>{
            console.log("DB running through:", MONGOURI)
            app.listen(port, ()=>{
                console.log("Server running via:", port);
            })
        })
        .catch((error)=>{
            console.log("Error starting Server:", error);
        })


        