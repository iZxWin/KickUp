const express = require("express");
const router = express.Router();
const Field = require("../models/Field");

// create a new field
router.post("/", async (req, res) => {
  try {
    // Generate incremental id_field
    const lastField = await Field.findOne().sort({ id_field: -1 });
    const nextId = lastField ? lastField.id_field + 1 : 1;

    const field = new Field({
      id_field: nextId,
      location: req.body.location,
      type: req.body.type,
      size: req.body.size,
      base_price: req.body.base_price
    });

    await field.save();
    res.status(201).json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating field" });
  }
});

// get all fields
router.get("/", async (req, res) => {
  try {
    const fields = await Field.find();
    res.json(fields);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching fields" });
  }
});

// get a field by ID
router.get("/:id", async (req, res) => {
  try {
    const field = await Field.findOne({ id_field: req.params.id });
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching field" });
  }
});

// update a field
router.put("/:id", async (req, res) => {
  try {
    const field = await Field.findOneAndUpdate(
      { id_field: req.params.id },
      req.body,
      { new: true }
    );
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating field" });
  }
});

// Patch a field by ID
router.patch("/:id", async (req, res) => {
  try {
    const field = await Field.findOneAndUpdate(
      { id_field: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating field" });
  }
});

// delete a field by ID
router.delete("/:id", async (req, res) => {
  try {
    const field = await Field.findOneAndDelete({ id_field: req.params.id });
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json({ message: "Field deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting field" });
  }
});

// delete all fields
router.delete("/", async (req, res) => {
  try {
    await Field.deleteMany({});
    res.json({ message: "All fields deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting fields" });
  }
});

module.exports = router;
