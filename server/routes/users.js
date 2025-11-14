const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");

// routes
router.post("/register", usersController.registerUser);
router.post("/login", usersController.loginUser);
router.get("/", usersController.getAllUsers);
router.get("/:id", usersController.getUserById);
router.put("/:id", usersController.updateUser);
router.patch("/:id", usersController.patchUser);
router.delete("/:id", usersController.deleteUser);
router.delete("/", usersController.deleteAllUsers);

module.exports = router;
