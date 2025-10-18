import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  section: String
});

export default mongoose.model("MenuItem", menuItemSchema);
