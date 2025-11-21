const express = require("express");
const router = express.Router();
const fieldsController = require("../../controllers/v1/fieldsController");

// routes
router.post("/fields", fieldsController.createField);
router.get("/fields", fieldsController.getAllFields);
router.get("/fields/:id", fieldsController.getFieldById);
router.put("/fields/:id", fieldsController.updateField);
router.patch("/fields/:id", fieldsController.patchField);
router.delete("/fields/:id", fieldsController.deleteField);
router.delete("/fields", fieldsController.deleteAllFields);
router.get("/fields/:field_id/reservations", fieldsController.getReservationsForField);
router.post("/fields/:field_id/reservations", fieldsController.createReservationForField);
router.get("/fields/:field_id/reservations/:reservation_id", fieldsController.getReservationForField);
router.delete("/fields/:field_id/reservations/:reservation_id", fieldsController.deleteReservationForField);
module.exports = router;