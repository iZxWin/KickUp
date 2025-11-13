const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  id_payment: { type: Number, unique: true },
  id_reservation: { type: Number, required: true }, // FK → Reservation
  amount: { type: Number, required: true },
  method: {type: String, enum: ["credit_card", "debit_card", "apple_pay"],required: true},
});

module.exports = mongoose.model("Payment", paymentSchema);