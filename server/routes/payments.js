const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const Reservation = require("../models/Reservation");

// create new payment
router.post("/payments/pay", async (req, res) => {
    try{
        
        // Validation if reservation exists
        const reservationExists = await Reservation.findOne({ id_reservation: req.body.id_reservation });
        if (!reservationExists) {
            return res.status(400).json({ message: "Reservation not found" });
        }
        
        // Generate incremental id_payment
        const lastPayment = await Payment.findOne().sort({id_payment: -1});
        const nextid = lastPayment ? lastPayment.id_payment + 1: 1;

        const payment = new Payment({
            id_payment : nextid,
            id_reservation : req.body.id_reservation,
            amount : req.body.amount,
            method : req.body.method
        });

        await payment.save();
        res.status(201).json(payment);
    } catch (err){
        console.error(err);
        res.status (500).json({message: "Error creating payment"});
    }
});

// get all payments
router.get("/payments", async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching payments" });
  }
});

// get a payment by ID
router.get("/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findOne({ id_payment: req.params.id });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching Pyament" });
  }
});

module.exports = router;
