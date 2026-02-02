require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // Path to your db.js
const menuRoutes = require("./routes/menuRoutes");

const app = express();

// 1. Connect to Database
connectDB();

// 2. Middleware
app.use(cors());
app.use(express.json());

// 3. Routes
app.use("/api/menu", menuRoutes);

// 4. THE MOST IMPORTANT PART: The Listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is officially running on http://localhost:${PORT}`);
  console.log(`📡 Testing endpoint: http://localhost:${PORT}/api/menu`);
});
