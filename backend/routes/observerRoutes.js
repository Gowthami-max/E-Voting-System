const express = require("express");
const router = express.Router();
const observerController = require("../controllers/observerController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/verify-receipt",
  authMiddleware,
  roleMiddleware(["observer"]),
  observerController.verifyReceipt
);

module.exports = router;
