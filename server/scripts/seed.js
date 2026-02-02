require("dotenv").config();
const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");

const sampleData = [
  {
    name: "Truffle Fries",
    category: "Appetizer",
    price: 12,
    isAvailable: true,
  },
  {
    name: "Classic Wagyu Burger",
    category: "Main Course",
    price: 22,
    isAvailable: true,
  },
  {
    name: "Matcha Cheesecake",
    category: "Dessert",
    price: 9,
    isAvailable: false,
  },
  { name: "Iced Oat Latte", category: "Beverage", price: 6, isAvailable: true },
];

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    await MenuItem.deleteMany(); // Clear existing
    await MenuItem.insertMany(sampleData);
    console.log("Database Seeded! 🌱");
    process.exit();
  })
  .catch((err) => console.error(err));
