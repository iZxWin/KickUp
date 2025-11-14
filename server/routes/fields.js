const express = require("express");
const router = express.Router();
const fieldController = require("../controllers/fieldController");

// routes
router.post("/", fieldController.createField);
router.get("/", fieldController.getAllFields);
router.get("/:id", fieldController.getFieldById);
router.put("/:id", fieldController.updateField);
router.patch("/:id", fieldController.patchField);
router.delete("/:id", fieldController.deleteField);
router.delete("/", fieldController.deleteAllFields);
router.get("/:field_id/reservations", fieldController.getReservationsForField);
router.post("/:field_id/reservations", fieldController.createReservationForField);
router.get("/:field_id/reservations/:reservation_id", fieldController.getReservationForField);
router.delete("/:field_id/reservations/:reservation_id", fieldController.deleteReservationForField);

module.exports = router;