const express = require("express");
const router = express.Router();
const paymentsController = require("../../controllers/v1/paymentsController");

// routes
router.post("/payments/pay", paymentsController.createPayment);
router.get("/payments", paymentsController.getAllPayments);
router.get("/payments/:id", paymentsController.getPaymentById);

module.exports = router;
