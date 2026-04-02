import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
  description: String,
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);