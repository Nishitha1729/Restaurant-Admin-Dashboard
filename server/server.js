require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Initialize Express and Connect DB
const app = express();
connectDB();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000", // Allow your Netlify URL
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }),
);
app.use(express.json()); // Essential for parsing POST/PUT request bodies

// Route Imports
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Use Routes
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

// Health Check (Good practice for Render deployment)
app.get("/", (req, res) => res.send("Eatoes API is running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port http://localhost:${PORT}`),
);
