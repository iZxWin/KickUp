const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema({
  id_field: { type: Number, unique: true }, // incremental ID
  location: { type: String, required: true },
  type: { 
    type: String, 
    enum: ["grass", "synthetic"], 
    required: true 
  },
  size: { 
    type: String, 
    enum: ["football_5", "football_7", "football_11"], 
    required: true 
  },
  base_price: { type: Number, required: true }
});

module.exports = mongoose.model("Field", fieldSchema);
