const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Field = require("../models/Field");
const Reservation = require("../models/Reservation");

// create a new field
router.post("/fields", async (req, res) => {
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
router.get("/fields", async (req, res) => {
  try {
    const fields = await Field.find();
    res.json(fields);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching fields" });
  }
});

// get a field by ID
router.get("/fields/:id", async (req, res) => {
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
router.put("/fields/:id", async (req, res) => {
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
router.patch("/fields/:id", async (req, res) => {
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
router.delete("/fields/:id", async (req, res) => {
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
router.delete("/fields", async (req, res) => {
  try {
    await Field.deleteMany({});
    res.json({ message: "All fields deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting fields" });
  }
});

// Get all reservations for a specific field
router.get("/fields/:field_id/reservations", async (req, res) => {
  try {
  
    const fieldId = parseInt(req.params.field_id);
    const reservations = await Reservation.find({ id_field: fieldId });

    res.json(reservations);
  } catch (err) {
    console.error("Error getting reservations:", err);
    res.status(500).json({ message: "Error getting reservations" });
  }
});

// Create a new reservation for a specific field putting the field ID in the URL
router.post("/fields/:field_id/reservations", async (req, res) => {
  try {
    const fieldId = parseInt(req.params.field_id);
    const { id_user, date, start_time, finish_time, total_amount } = req.body;

    // check if field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) {
      return res.status(404).json({ message: "Field not found" });
    }
    
    // check if user exists
    const user = await User.findOne({ id_user });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check for scheduling conflicts
    const conflict = await Reservation.findOne({
      id_field: fieldId,
      date,
      $or: [
        { start_time: { $lt: finish_time }, finish_time: { $gt: start_time } }
      ]
    });

    if (conflict) {
      return res.status(409).json({ message: "Field not available" });
    }

    // Generate incremental ID for reservation
    const last = await Reservation.findOne().sort({ id_reservation: -1 });
    const nextId = last ? last.id_reservation + 1 : 1;

    const newReservation = new Reservation({
      id_reservation: nextId,
      id_field: fieldId,
      id_user,
      date,
      start_time,
      finish_time,
      total_amount
    });

    await newReservation.save();
    res.status(201).json(newReservation);
  } catch (err) {
    res.status(500).json({ message: "Error creating reservation" });
  }
});

// Get a specific reservation for a specific field
router.get("/fields/:field_id/reservations/:reservation_id", async (req, res) => {
  try {
    const fieldId = Number(req.params.field_id);
    const reservationId = Number(req.params.reservation_id);

    // Verify if the field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) return res.status(404).json({ message: "Field not found" });

    // Verify if the reservation exists
    const reservation = await Reservation.findOne({
      id_field: fieldId,
      id_reservation: reservationId
    });

    if (!reservation) return res.status(404).json({ message: "Reservation not found" });

    res.json(reservation);
  } catch (err) {
    console.error("Error getting reservation:", err);
    res.status(500).json({ message: "Error getting reservation" });
  }
});

// Delete a specific reservation for a specific field
router.delete("/fields/:field_id/reservations/:reservation_id", async (req, res) => {
  try {
    const fieldId = Number(req.params.field_id);
    const reservationId = Number(req.params.reservation_id);

    // Verify if the field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) return res.status(404).json({ message: "Field not found" });

    // Verify if the reservation exists
    const reservation = await Reservation.findOne({
      id_field: fieldId,
      id_reservation: reservationId
    });
    if (!reservation) return res.status(404).json({ message: "Reservation not found" });

    // Delete the reservation
    await Reservation.deleteOne({ id_field: fieldId, id_reservation: reservationId });
    res.json({ message: "Reservation deleted" });
  } catch (err) {
    console.error("Error deleting reservation:", err);
    res.status(500).json({ message: "Error deleting reservation" });
  }
});


module.exports = router;