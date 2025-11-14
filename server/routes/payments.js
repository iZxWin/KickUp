const express = require("express");
const router = express.Router();
const paymentsController = require("../controllers/paymentsController");

// routes
router.post("/", paymentsController.createPayment);
router.get("/", paymentsController.getAllPayments);
router.get("/:id", paymentsController.getPaymentById);

module.exports = router;
