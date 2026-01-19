import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB connected");

  // SERVER JALAN SETELAH DB CONNECT
  app.listen(3000, () => {
    console.log("Server running 3000");
  });

})
.catch(err => {
  console.log("DB ERROR:", err);
});
 
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

