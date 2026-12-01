const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// IMPORTANT: Middleware must come before routes
app.use(cors());
app.use(express.json());

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        message: "Task Management Backend is running!",
        status: "success"
    });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("MongoDB Error:", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});