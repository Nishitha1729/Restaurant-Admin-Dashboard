const Order = require("../models/Order");

exports.getTopSellers = async (req, res) => {
  try {
    const topSellers = await Order.aggregate([
      { $unwind: "$items" }, // Deconstruct the items array
      {
        $group: {
          _id: "$items.menuItem",
          totalQty: { $sum: "$items.quantity" },
        },
      },
      {
        $lookup: {
          from: "menuitems", // Ensure this matches your collection name in Atlas
          localField: "_id",
          foreignField: "_id",
          as: "details",
        },
      },
      { $unwind: "$details" }, // Turn details array into an object
      { $sort: { totalQty: -1 } },
      { $limit: 5 },
    ]);

    res.status(200).json(topSellers);
  } catch (error) {
    res.status(500).json({ message: "Analytics failed", error: error.message });
  }
};
