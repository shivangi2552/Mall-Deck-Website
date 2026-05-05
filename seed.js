import mongoose from "mongoose";
import dotenv from "dotenv";
import Shop from "./models/Shop.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Shop.deleteMany();

await Shop.insertMany([
  { name: "Domino's", category: "food", type: "Pizza", floor: "2nd Floor" },
  { name: "KFC", category: "food", type: "Fast Food", floor: "Food Court" },
  { name: "Zara", category: "shopping", type: "Fashion", floor: "1st Floor" },
  { name: "H&M", category: "shopping", type: "Clothing", floor: "1st Floor" },
  { name: "PVR Cinemas", category: "entertainment", type: "Movies", floor: "3rd Floor" },
]);

console.log("Data Inserted");
process.exit();