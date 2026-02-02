const menuController = require("../controllers/menuController");

const express = require("express");
const router = express.Router();
const {
  getMenuItems,
  createMenuItem,
  updateAvailability,
} = require("../controllers/menuController");

router.get("/", getMenuItems);
router.post("/", createMenuItem);
router.patch("/:id/availability", updateAvailability);

module.exports = router;
console.log("Controller Check:", menuController);
