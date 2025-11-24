const Field = require("../../models/Field");
const User = require("../../models/User");
const Reservation = require("../../models/Reservation");


// create a new field
exports.createField = async (req, res) => {
  try {
    // Validate required fields before saving
    const { location, type, size, base_price } = req.body;
    if (!location || location.trim() === "") {
      return res.status(400).json({ message: "Field location is required" });
    }

    // Generate incremental id_field
    const lastField = await Field.findOne().sort({ id_field: -1 });
    const nextId = lastField ? lastField.id_field + 1 : 1;

    const field = new Field({
      id_field: nextId,
      location: location.trim(),
      type,
      size,
      base_price
    });

    await field.save();
    return res.status(201).json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating field" });
  }
};

// get all fields
exports.getAllFields = async (req, res) => {
  try {
    // Build query filter from query parameters
    const filter = {};

    // Exact match filters
    if (req.query.location) {
      filter.location = req.query.location;
    }
    if (req.query.type) {
      filter.type = req.query.type;
    }
    if (req.query.size) {
      filter.size = req.query.size;
    }

    // Price filters (less than or equal, greater than or equal, exact)
    if (req.query.base_price_lte || req.query.base_price_gte || req.query.base_price) {
      filter.base_price = {};
      if (req.query.base_price_lte) {
        filter.base_price.$lte = parseFloat(req.query.base_price_lte);
      }
      if (req.query.base_price_gte) {
        filter.base_price.$gte = parseFloat(req.query.base_price_gte);
      }
      if (req.query.base_price) {
        filter.base_price = parseFloat(req.query.base_price);
      }
    }

    // Building a sorting object
    const sortVariable = {};
    const allowedSortFields = ['id_field', 'location', 'type', 'size', 'base_price'];
    let sortingAttribute;
    let direction;
    if (req.query.sort) {
      
      // Check if it starts with '-'
      if (req.query.sort.startsWith("-")) {
        // extracting which variable the user wants to sort
        sortingAttribute = req.query.sort.slice(1);
        direction = -1 ; //user wrote "-price" so wants desc. order
      
      } else {
        sortingAttribute = req.query.sort;
        direction = 1; //aka. the user wrote "price"
      }

      if (!allowedSortFields.includes(sortingAttribute)) {
      return res.status(400).json({ message: "Error! The sorting variable does not exist."});
      }

      sortVariable[sortingAttribute] = direction; 
    }
    
    const fields = (await Field.find(filter).sort(sortVariable));
    res.json(fields);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching fields" });
  }
};

// get a field by ID
exports.getFieldById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: "ID must be numeric" });

    const field = await Field.findOne({ id_field: id });
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching field" });
  }
};

// update a field
exports.updateField = async (req, res) => {
  try {
    const field = await Field.findOneAndUpdate(
      { id_field: req.params.id },
      req.body,
      { new: true }
    );
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating field" });
  }
};

// Patch a field by ID
exports.patchField = async (req, res) => {
  try {
    const field = await Field.findOneAndUpdate(
      { id_field: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json(field);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating field" });
  }
};

// delete a field by ID
exports.deleteField = async (req, res) => {
  try {
    const field = await Field.findOneAndDelete({ id_field: req.params.id });
    if (!field) return res.status(404).json({ message: "Field not found" });
    res.json({ message: "Field deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting field" });
  }
};

// delete all fields
exports.deleteAllFields = async (req, res) => {
  try {
    await Field.deleteMany({});
    res.json({ message: "All fields deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting fields" });
  }
};

// Get all reservations for a specific field
exports.getReservationsForField = async (req, res) => {
  try {
  
    const fieldId = parseInt(req.params.field_id);
    const reservations = await Reservation.find({ id_field: fieldId });

    res.json(reservations);
  } catch (err) {
    console.error("Error getting reservations:", err);
    res.status(500).json({ message: "Error getting reservations" });
  }
};

// Create a new reservation for a specific field putting the field ID in the URL
exports.createReservationForField = async (req, res) => {
  try {
    const fieldId = parseInt(req.params.field_id);
    const { id_user, date, start_time, finish_time, total_amount } = req.body;

    // check if field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) {
      return res.status(404).json({ message: "Field not found" });
    }
    
    // check if user exists
    const user = await User.findOne({ id_user });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check for scheduling conflicts
    const conflict = await Reservation.findOne({
      id_field: fieldId,
      date,
      $or: [
        { start_time: { $lt: finish_time }, finish_time: { $gt: start_time } }
      ]
    });

    if (conflict) {
      return res.status(409).json({ message: "Field not available" });
    }

    // Generate incremental ID for reservation
    const last = await Reservation.findOne().sort({ id_reservation: -1 });
    const nextId = last ? last.id_reservation + 1 : 1;

    const newReservation = new Reservation({
      id_reservation: nextId,
      id_field: fieldId,
      id_user,
      date,
      start_time,
      finish_time,
      total_amount
    });

    await newReservation.save();
    res.status(201).json(newReservation);
  } catch (err) {
    res.status(500).json({ message: "Error creating reservation" });
  }
};

// Get a specific reservation for a specific field
exports.getReservationForField = async (req, res) => {
  try {
    const fieldId = Number(req.params.field_id);
    const reservationId = Number(req.params.reservation_id);

    // Verify if the field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) return res.status(404).json({ message: "Field not found" });

    // Verify if the reservation exists
    const reservation = await Reservation.findOne({
      id_field: fieldId,
      id_reservation: reservationId
    });

    if (!reservation) return res.status(404).json({ message: "Reservation not found" });

    res.json(reservation);
  } catch (err) {
    console.error("Error getting reservation:", err);
    res.status(500).json({ message: "Error getting reservation" });
  }
};

// Delete a specific reservation for a specific field
exports.deleteReservationForField = async (req, res) => {
  try {
    const fieldId = Number(req.params.field_id);
    const reservationId = Number(req.params.reservation_id);

    // Verify if the field exists
    const field = await Field.findOne({ id_field: fieldId });
    if (!field) return res.status(404).json({ message: "Field not found" });

    // Verify if the reservation exists
    const reservation = await Reservation.findOne({
      id_field: fieldId,
      id_reservation: reservationId
    });
    if (!reservation) return res.status(404).json({ message: "Reservation not found" });

    // Delete the reservation
    await Reservation.deleteOne({ id_field: fieldId, id_reservation: reservationId });
    res.json({ message: "Reservation deleted" });
  } catch (err) {
    console.error("Error deleting reservation:", err);
    res.status(500).json({ message: "Error deleting reservation" });
  }
};