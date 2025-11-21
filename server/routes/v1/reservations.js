const express = require("express");
const router = express.Router();
const reservationsController = require("../../controllers/v1/reservationsController");

// routes
router.post("/reservations", reservationsController.createReservation);
router.get("/reservations", reservationsController.getAllReservations);
router.get("/reservations/:id", reservationsController.getReservationById);
router.put("/reservations/:id", reservationsController.updateReservation);
router.patch("/reservations/:id", reservationsController.patchReservation);
router.delete("/reservations/:id", reservationsController.deleteReservation);
router.delete("/reservations", reservationsController.deleteAllReservations);

module.exports = router;