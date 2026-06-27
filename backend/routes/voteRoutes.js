const express = require("express");
const router = express.Router();
const voteController = require("../controllers/voteController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const timeLimitMiddleware = require("../middleware/timeLimitMiddleware");

router.post(
  "/cast",
  authMiddleware,
  roleMiddleware(["voter"]),
  timeLimitMiddleware,
  voteController.castVote
);

module.exports = router;
