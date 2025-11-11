const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  id_user: { type: Number, unique: true }, // incremental ID
  role: { type: String, enum: ["admin", "customer"], default: "customer" },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);
