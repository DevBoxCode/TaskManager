import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from './routes/taskRoutes.js';
import dotenv from "dotenv";

dotenv.config();
const app=express();
app.use(express.json());

app.use("/api/tasks", taskRoutes)

mongoose.connect(process.env.MONGO_URI,{
    dbName:'TaskList'
}).then(()=>console.log("MongoDB Connected!!")).catch(err=>console.log(err));

const PORT=process.env.PORT || 4000;
app.listen(PORT,()=>console.log(`Server is running at http://localhost:${PORT}`));