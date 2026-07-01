import express from "express";
import dotenv from 'dotenv'
dotenv.config()
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
import userRouter from "./src/routes/userRoutes.js";
import noteRouter from "./src/routes/noteRoutes.js";





const app = express();

const port = process.env.PORT || 8000;
app.use(
    cors({
        origin: process.env.FRONTEND_URL, // your Vite frontend URL
        credentials: true, // allow cookies/auth headers if needed
    })
);
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRoutes);
app.use("/api/user", userRouter);
app.use("/api/notes", noteRouter);

app.get("/", (req, res) => {
    res.send("Backend is running...");
});

app.listen(port, () => {
    connectDB()
    console.log(`Server is running on port ${port}`);
});