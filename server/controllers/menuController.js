const MenuItem = require("../models/MenuItem");

exports.getMenuItems = async (req, res) => {
  try {
    const { q, category } = req.query;
    let query = {};

    // 1. Handle Search
    if (q) {
      query.name = { $regex: q, $options: "i" }; // Case-insensitive search
    }

    // 2. Handle Category Filter
    if (category) {
      query.category = category;
    }

    const items = await MenuItem.find(query);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching menu", error });
  }
};
// server/controllers/menuController.js

exports.getMenuItems = async (req, res) => {
  /* ... */
};
exports.createMenuItem = async (req, res) => {
  /* ... */
};
exports.updateAvailability = async (req, res) => {
  /* ... */
};
