const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/add-candidate",
  authMiddleware,
  roleMiddleware(["admin"]),
  adminController.addCandidate
);

router.post(
  "/configure-election",
  authMiddleware,
  roleMiddleware(["admin"]),
  adminController.configureElection
);

router.post(
  "/open-voting",
  authMiddleware,
  roleMiddleware(["admin"]),
  adminController.openVoting
);

router.post(
  "/close-voting",
  authMiddleware,
  roleMiddleware(["admin"]),
  adminController.closeVoting
);

router.post(
  "/publish-results",
  authMiddleware,
  roleMiddleware(["admin"]),
  adminController.publishResults
);

module.exports = router;
