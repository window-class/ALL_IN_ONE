import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

//Authentication Routes
import authRoutes from './routes/auth.js';
//Other routes will go here

const app = express();
      app.use(express.json());
      app.use(cors());
      dotenv.config();
      app.use("/api/auth", authRoutes);
      
const PORT = process.env.PORT || 7475;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO)
        .then(()=>{
            console.log("Database connected on:", MONGO);
        app.listen(PORT, ()=>{
            console.log("Server running better on port:", PORT);
        })    
        })
        .catch((error)=>{
            console.log("Error connecting DB or server crashed with error:", error);
        })