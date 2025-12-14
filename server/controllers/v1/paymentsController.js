const Payment = require("../../models/Payment");
const Reservation = require("../../models/Reservation");

// create new payment
exports.createPayment = async (req, res) => {
    try{
        // Check if id_reservation is provided
        if (req.body.id_reservation === undefined || req.body.id_reservation === null) {
            return res.status(404).json({ message: "Reservation not found" });
        }
        
        // Parse id_reservation to ensure it's a number
        const idReservation = parseInt(req.body.id_reservation, 10);
        
        if (isNaN(idReservation)) {
            return res.status(404).json({ message: "Reservation not found" });
        }
        
        // Validation if reservation exists
        const reservationExists = await Reservation.findOne({ id_reservation: idReservation });
        if (!reservationExists) {
            return res.status(404).json({ message: "Reservation not found" });
        }
        
        // Check if payment already exists for this reservation
        const existingPayment = await Payment.findOne({ id_reservation: idReservation });
        if (existingPayment) {
            return res.status(409).json({ message: "Payment already exists for this reservation" });
        }
        
        // Generate incremental id_payment using aggregation for better reliability
        const lastPayment = await Payment.findOne().sort({id_payment: -1});
        const nextid = lastPayment ? lastPayment.id_payment + 1 : 1;

        const payment = new Payment({
            id_payment: nextid,
            id_reservation: idReservation,
            amount: parseFloat(req.body.amount),
            method: req.body.method
        });

        await payment.save();
        res.status(201).json(payment);
    } catch (err){
        console.error("Payment creation error:", err);
        // Handle duplicate key error
        if (err.code === 11000) {
            return res.status(409).json({ message: "Duplicate payment ID, please try again" });
        }
        res.status(500).json({ message: "Error creating payment", error: err.message });
    }
};

// get all payments
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching payments" });
  }
};

// get a payment by ID
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findOne({ id_payment: req.params.id });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching Pyament" });
  }
};