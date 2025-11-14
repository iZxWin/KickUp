const express = require("express");
const router = express.Router();
const fieldsController = require("../controllers/fieldsController");

// routes
router.post("/", fieldsController.createField);
router.get("/", fieldsController.getAllFields);
router.get("/:id", fieldsController.getFieldById);
router.put("/:id", fieldsController.updateField);
router.patch("/:id", fieldsController.patchField);
router.delete("/:id", fieldsController.deleteField);
router.delete("/", fieldsController.deleteAllFields);
router.get("/:field_id/reservations", fieldsController.getReservationsForField);
router.post("/:field_id/reservations", fieldsController.createReservationForField);
router.get("/:field_id/reservations/:reservation_id", fieldsController.getReservationForField);
router.delete("/:field_id/reservations/:reservation_id", fieldsController.deleteReservationForField);

module.exports = router;