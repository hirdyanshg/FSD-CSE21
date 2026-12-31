import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// User routes
app.use("/api/users", userRoutes);

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/REVORA")
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to REVORA API");
});