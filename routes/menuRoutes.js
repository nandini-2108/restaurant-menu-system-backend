import express from "express";
import MenuItem from "../models/MenuItem.js";

const router = express.Router();

// GET all items
router.get("/", async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// CREATE new item
router.post("/", async (req, res) => {
  const newItem = new MenuItem(req.body);
  const saved = await newItem.save();
  res.json(saved);
});

// UPDATE item
router.put("/:id", async (req, res) => {
  const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE item
router.delete("/:id", async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
