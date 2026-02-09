const express = require("express");
const router = express.Router();
const peminjamanController = require("../controllers/peminjamanController");
const { verifyToken, verifyRole } = require("../middleware/userMiddleware");

router.get("/", verifyToken, peminjamanController.getAllPeminjaman);
router.get("/report", [verifyToken, verifyRole(["admin", "petugas"])], peminjamanController.generateReport);
router.post("/", verifyToken, peminjamanController.createPeminjaman);

// Petugas/Admin actions
router.put("/:id/approve", [verifyToken, verifyRole(["admin", "petugas"])], peminjamanController.approvePeminjaman);
router.put("/:id/return", [verifyToken, verifyRole(["admin", "petugas"])], peminjamanController.returnPeminjaman);

module.exports = router;
