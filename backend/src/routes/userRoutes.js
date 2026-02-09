const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { verifyToken, verifyRole } = require("../middleware/userMiddleware");

// Admin only - Managing users
router.get("/", [verifyToken, verifyRole(["admin"])], userController.getAllUsers);
router.get("/:id", [verifyToken, verifyRole(["admin"])], userController.getUserById);
router.post("/", [verifyToken, verifyRole(["admin"])], userController.createUser);
router.put("/:id", [verifyToken, verifyRole(["admin"])], userController.updateUser);
router.delete("/:id", [verifyToken, verifyRole(["admin"])], userController.deleteUser);

module.exports = router;
