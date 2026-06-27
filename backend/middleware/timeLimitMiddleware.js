const Election = require("../models/Election");

const timeLimitMiddleware = async (req, res, next) => {
  try {
    const election = await Election.findOne();

    if (!election) {
      return res.status(400).json({ message: "Election not configured" });
    }

    const now = new Date();

    // 🚫 Before start
    if (now < election.votingStartTime) {
      return res.status(403).json({
        message: "Voting has not started yet"
      });
    }

    // 🚫 After end
    if (now > election.votingEndTime) {
      return res.status(403).json({
        message: "Voting has ended"
      });
    }

    // 🔐 Emergency manual override (optional)
    if (election.isVotingOpen === false) {
      return res.status(403).json({
        message: "Voting temporarily disabled by admin"
      });
    }

    next();

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Voting validation failed" });
  }
};

module.exports = timeLimitMiddleware;