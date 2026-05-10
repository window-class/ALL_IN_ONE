import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import cors from 'cors'

import tradeRoute from './routes/TradeRoute.js';
import traineeRoute from './routes/TraineeRoute.js'
import markRoute from './routes/MarkRoute.js'
import reportRoute from './routes/report.js'

//Authentication Routes
import authRoutes from './routes/auth.js';

  const app = express();
        
        app.use(express.json());
        app.use(bodyParser.json());
        dotenv.config();
        app.use(cors());

        app.use("/jon", tradeRoute);
        app.use("/jon", traineeRoute);
        app.use("/jon", markRoute);
        app.use("/jon", reportRoute);
        app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 9697;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO)
        .then(()=>{
            console.log("Database connected:", MONGO);
        app.listen(PORT,()=>{
            console.log("Server will listen on port:", PORT);
        })    
        })
        .catch((error)=>{
            console.log("Error running server or db crashed:", error);
        });