// server/routes/menuRoutes.js
const express = require("express");
const router = express.Router();

// ⚠️ CHECK THESE NAMES CAREFULLY
const {
  getMenuItems,
  createMenuItem,
  updateAvailability,
} = require("../controllers/menuController");

router.get("/", getMenuItems);
router.post("/", createMenuItem); // <-- Is line 12 one of these?
router.patch("/:id/availability", updateAvailability);

module.exports = router;
