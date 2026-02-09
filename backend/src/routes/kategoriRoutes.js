const express = require("express");
const router = express.Router();
const kategoriController = require("../controllers/kategoriController");
const { verifyToken, verifyRole } = require("../middleware/userMiddleware");

// Public (or maybe authenticated users only?) - Reading categories
router.get("/", verifyToken, kategoriController.getAllKategori);
router.get("/:id", verifyToken, kategoriController.getKategoriById);

// Admin only - Managing categories
router.post("/", [verifyToken, verifyRole(["admin"])], kategoriController.createKategori);
router.put("/:id", [verifyToken, verifyRole(["admin"])], kategoriController.updateKategori);
router.delete("/:id", [verifyToken, verifyRole(["admin"])], kategoriController.deleteKategori);

module.exports = router;
