const express = require("express");
const router = express.Router();
const reservationsController = require("../controllers/reservationsController");

// routes
router.post("/", reservationsController.createReservation);
router.get("/", reservationsController.getAllReservations);
router.get("/:id", reservationsController.getReservationById);
router.put("/:id", reservationsController.updateReservation);
router.patch("/:id", reservationsController.patchReservation);
router.delete("/:id", reservationsController.deleteReservation);
router.delete("/", reservationsController.deleteAllReservations);

module.exports = router;