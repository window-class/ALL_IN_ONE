import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'

import pro from './routes/Pro.js'
import In from './routes/In.js'
import Out from './routes/Out.js'
import router3 from './routes/reportRoute.js'
//Authentication Routes
import authRoutes from './routes/auth.js';
const app=express();

app.use(express.json());
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

app.use("/api", pro);
app.use("/api", In);
app.use("/api", Out);
app.use('/api', router3);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 8978;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO).then(()=>{
    console.log("Database connected:", MONGO);
   app.listen(PORT, ()=>{
    console.log("Server running on port:", PORT);
   }) 
}).catch((error)=>{
    console.log(`Error found while connecting: ${error}`);
})