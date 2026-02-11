import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import sensorDataRoutes from "./routes/sensorDataRoutes.js";
import dailyDataRoutes from "./routes/dailyDataRoutes.js";

//cron job (auto-runs every 4 hrs)
import "./config/cron.js";

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());


//routes 
app.use("/api/auth",authRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/departments",departmentRoutes);
app.use("/api/users",userRoutes);
app.use("/api/sensors",sensorRoutes);
app.use("/api/sensor-data",sensorDataRoutes);
app.use("/api/daily-data",dailyDataRoutes);


const PORT = process.env.PORT || 8100
const startServer = async()=>{
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`)
        });
    }
    catch(error){
        console.error ("Failed to connect to MongoDB",error)
        process.exit(1);
    }
}
startServer();
