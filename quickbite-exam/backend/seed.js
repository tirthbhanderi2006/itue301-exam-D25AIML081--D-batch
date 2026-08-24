require("dotenv").config();
const mongoose = require("mongoose");
const Restaurant = require("./models/Restaurant");

const restaurants = [
  { name: "Spice Garden", cuisine: "Indian", rating: 4.7, isOpen: true },
  { name: "Burger Hub", cuisine: "Fast Food", rating: 4.4, isOpen: true },
  { name: "Pizza Corner", cuisine: "Italian", rating: 4.5, isOpen: false },
  { name: "Green Bowl", cuisine: "Healthy", rating: 4.2, isOpen: true }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Restaurant.deleteMany({});
  await Restaurant.insertMany(restaurants);
  console.log("Restaurants seeded successfully");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
