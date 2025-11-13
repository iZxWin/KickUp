const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// create a new reservation
router.post("/", async (req, res) => {
	try {
		// Generate incremental id_reservation
		const last = await Reservation.findOne().sort({ id_reservation: -1 });
		const nextId = last ? last.id_reservation + 1 : 1;

		const reservation = new Reservation({
			id_reservation: nextId,
			id_user: req.body.id_user,
			id_field: req.body.id_field,
			date: req.body.date,
			start_time: req.body.start_time,
			finish_time: req.body.finish_time,
			total_amount: req.body.total_amount
		});

		await reservation.save();
		res.status(201).json(reservation);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error creating reservation" });
	}
});

// get all reservations
router.get("/", async (req, res) => {
	try {
		const reservations = await Reservation.find();
		res.json(reservations);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error fetching reservations" });
	}
});

// get a reservation by ID
router.get("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id, 10);
		const reservation = await Reservation.findOne({ id_reservation: id });
		if (!reservation) return res.status(404).json({ message: "Reservation not found" });
		res.json(reservation);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error fetching reservation" });
	}
});

// update a reservation (PUT)
router.put("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id, 10);
		const reservation = await Reservation.findOneAndUpdate({ id_reservation: id }, req.body, { new: true });
		if (!reservation) return res.status(404).json({ message: "Reservation not found" });
		res.json(reservation);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error updating reservation" });
	}
});

// patch a reservation (partial update)
router.patch("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id, 10);
		const reservation = await Reservation.findOneAndUpdate({ id_reservation: id }, { $set: req.body }, { new: true });
		if (!reservation) return res.status(404).json({ message: "Reservation not found" });
		res.json(reservation);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error updating reservation" });
	}
});

// delete a reservation by ID
router.delete("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id, 10);
		const reservation = await Reservation.findOneAndDelete({ id_reservation: id });
		if (!reservation) return res.status(404).json({ message: "Reservation not found" });
		res.json({ message: "Reservation deleted successfully" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error deleting reservation" });
	}
});

// delete all reservations
router.delete("/", async (req, res) => {
	try {
		await Reservation.deleteMany({});
		res.json({ message: "All reservations deleted successfully" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Error deleting reservations" });
	}
});


module.exports = router;