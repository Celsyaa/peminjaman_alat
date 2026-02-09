const express = require("express");
const router = express.Router();
const alatController = require("../controllers/alatController");
const { verifyToken, verifyRole } = require("../middleware/userMiddleware");

router.get("/", verifyToken, alatController.getAllAlat);
router.get("/:id", verifyToken, alatController.getAlatById);

router.post("/", [verifyToken, verifyRole(["admin"])], alatController.createAlat);
router.put("/:id", [verifyToken, verifyRole(["admin"])], alatController.updateAlat);
router.delete("/:id", [verifyToken, verifyRole(["admin"])], alatController.deleteAlat);

module.exports = router;