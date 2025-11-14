const express = require("express");
const router = express.Router();
const User = require("../models/User");

// REGISTER 
router.post("/users/register", async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    // Verify if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Generate incremental id_user 
    const lastUser = await User.findOne().sort({ id_user: -1 });
    const nextId = lastUser ? lastUser.id_user + 1 : 1;

    // Create new user
    const newUser = new User({
      id_user: nextId,
      first_name,
      last_name,
      email,
      password
    });

    await newUser.save();
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id_user: newUser.id_user,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error registering user" });
  }
});

// LOGIN
router.post("/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id_user: user.id_user,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error logging in" });
  }
});

// Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users" });
  }
});

// Get a user by ID
router.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findOne({ id_user: req.params.id });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching user" });
  }
});

// Update a user by ID
router.put("/users/:id", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { id_user: req.params.id },
      req.body,
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating user" });
  }
});

// Patch a user by ID
router.patch("/users/:id", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { id_user: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error patching user" });
  }
});

// Delete a user by ID
router.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ id_user: req.params.id });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting user" });
  }
});

// Delete all users
router.delete("/users", async (req, res) => {
  try {
    await User.deleteMany();
    res.json({ message: "All users deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting users" });
  }
});

module.exports = router;
