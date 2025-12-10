const Reservation = require("../../models/Reservation");
const User = require("../../models/User");
const Field = require("../../models/Field");
const { buildReservationLinks } = require("../../hateoas/buildReservationLinks");

// create a new reservation
exports.createReservation = async (req, res) => {
    try {
        // Validation 1: Check if user exists
        const userExists = await User.findOne({ id_user: req.body.id_user });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }

        // Validation 2: Check if field exists
        const fieldExists = await Field.findOne({ id_field: req.body.id_field });
        if (!fieldExists) {
            return res.status(400).json({ message: "Field not found" });
        }

        const dateExists = await Reservation.findOne({ date: req.body.date });
        if (!req.body.date) {
            return res.status(400).json({ message: "Date is required" });
        }

        // Validation 3: Check for booking conflicts (same field, date, and overlapping time)
        const conflict = await Reservation.findOne({
            id_field: req.body.id_field,
            date: req.body.date,
            $or: [ // this is a mongoDB OR query that returns at least one of the conditions is true

                // New booking starts during an existing booking - example: Existing: 2pm-4pm, New: 3pm-5pm
                // $lte mean ≤ and $gt mean >
                { start_time: { $lte: req.body.start_time }, finish_time: { $gt: req.body.start_time } },
                
                // New booking ends during an existing booking - Example: Existing: 3pm-5pm, New: 2pm-4pm
                { start_time: { $lt: req.body.finish_time }, finish_time: { $gte: req.body.finish_time } },
                
                // New booking completely surrounds an existing booking - Example: Existing: 3pm-4pm, New: 2pm-5pm
                { start_time: { $gte: req.body.start_time }, finish_time: { $lte: req.body.finish_time } }
            ]
        });
        if (conflict) {
            return res.status(409).json({ message: "Field is already booked for this time slot" });
        }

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
};

// get all reservations (with optional user filter)
exports.getAllReservations = async (req, res) => {
    try {
        // Check if user_id query parameter is provided to filter by user
        const filter = {};
        if (req.query.user_id) {
            filter.id_user = parseInt(req.query.user_id, 10);
        }
        
        const reservations = await Reservation.find(filter);
        
        // Add HATEOAS links to each reservation
        const reservationsWithLinks = reservations.map(reservation => ({
            ...reservation.toObject(),
            _links: buildReservationLinks(reservation)
        }));
        
        res.json(reservationsWithLinks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching reservations" });
    }
};

// get a reservation by ID
exports.getReservationById = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const reservation = await Reservation.findOne({ id_reservation: id });
        if (!id) return res.status(404).json({ message: "ID not found" });
        if (!reservation) return res.status(404).json({ message: "Reservation not found" });
        
        // Build HATEOAS response
        const response = {
            ...reservation.toObject(),
            _links: buildReservationLinks(reservation)
        };
        
        res.json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching reservation" });
    }
};

// update a reservation (PUT)
exports.updateReservation = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const reservation = await Reservation.findOneAndUpdate({ id_reservation: id }, req.body, { new: true });
        if (!id) return res.status(404).json({ message: "ID not found" });
        if (!reservation) return res.status(404).json({ message: "Reservation not found" });
        res.json(reservation);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating reservation" });
    }
};

// patch a reservation (partial update)
exports.patchReservation = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const reservation = await Reservation.findOneAndUpdate({ id_reservation: id }, { $set: req.body }, { new: true });
        if (!id) return res.status(404).json({ message: "ID not found" });
        if (!reservation) return res.status(404).json({ message: "Reservation not found" });
        res.json(reservation);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating reservation" });
    }
};

// delete a reservation by ID
exports.deleteReservation = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const reservation = await Reservation.findOneAndDelete({ id_reservation: id });
        if (!id) return res.status(404).json({ message: "ID not found" });
        if (!reservation) return res.status(404).json({ message: "Reservation not found" });
        res.json({ message: "Reservation deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting reservation" });
    }
};

// delete all reservations
exports.deleteAllReservations = async (req, res) => {
    try {
        await Reservation.deleteMany({});
        res.json({ message: "All reservations deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting reservations" });
    }
};
