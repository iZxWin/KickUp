const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  id_reservation: { type: Number, unique: true },
  id_user: { type: Number, required: true },     // FK → User
  id_field: { type: Number, required: true },    // FK → Field
  date: { type: Date, required: true },          // Reservation date
  start_time: { type: String, required: true },  // Ej: "14:00"
  finish_time: { type: String, required: true }, // Ej: "15:00"
  total_amount: { type: Number, required: true } // Total amount to pay
});

module.exports = mongoose.model("Reservation", reservationSchema);