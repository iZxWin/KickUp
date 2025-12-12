const express = require("express");
const router = express.Router();
const usersController = require("../../controllers/v1/usersController");

// routes
router.post("/users", usersController.registerUser);
router.post("/users/sessions", usersController.loginUser);
router.get("/users", usersController.getAllUsers);
router.get("/users/:id", usersController.getUserById);
router.put("/users/:id", usersController.updateUser);
router.patch("/users/:id", usersController.patchUser);
router.delete("/users/:id", usersController.deleteUser);
router.delete("/users", usersController.deleteAllUsers);

module.exports = router;
