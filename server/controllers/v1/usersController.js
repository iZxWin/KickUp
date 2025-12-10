const User = require("../../models/User");

// REGISTER 
exports.registerUser = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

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
};

// LOGIN
exports.loginUser = async (req, res) => {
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
};

// Get all users with pagination support
exports.getAllUsers = async (req, res) => {
  try {
    // Check if pagination parameters are provided
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);
    
    // If no pagination parameters, return all users (backward compatibility)
    if (!page && !limit) {
      const users = await User.find().sort({ id_user: 1 });
      return res.json(users);
    }

    // Pagination logic
    const currentPage = page || 1;
    const pageLimit = limit || 10;
    const skip = (currentPage - 1) * pageLimit;

    // Get total count for pagination info
    const totalUsers = await User.countDocuments();
    
    // Get paginated users
    const users = await User.find()
      .sort({ id_user: 1 }) // Sort by id for consistent pagination
      .skip(skip)
      .limit(pageLimit);

    const totalPages = Math.ceil(totalUsers / pageLimit);
    const hasNextPage = currentPage < totalPages;

    res.json({
      users,
      pagination: {
        currentPage,
        totalPages,
        totalUsers,
        hasNextPage,
        limit: pageLimit
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users" });
  }
};

// Get a user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findOne({ id_user: req.params.id });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching user" });
  }
};

// Update a user by ID
exports.updateUser = async (req, res) => {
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
};

// Patch a user by ID
exports.patchUser = async (req, res) => {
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
};

// Delete a user by ID
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ id_user: req.params.id });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting user" });
  }
};

// Delete all users
exports.deleteAllUsers = async (req, res) => {
  try {
    await User.deleteMany();
    res.json({ message: "All users deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting users" });
  }
};