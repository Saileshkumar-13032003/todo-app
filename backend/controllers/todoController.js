const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const todoRoutes = require("./routes/todoRoutes");

dotenv.config();
connectDB();

const app = express();

// 1. MUST HAVE: CORS (Place this FIRST)
app.use(
  cors({
    origin: "http://localhost:5173", // Your Vite/React URL
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  })
);

// 2. MUST HAVE: JSON Parser
app.use(express.json());

// 3. ROUTES
app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
