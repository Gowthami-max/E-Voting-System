const FraudLog = require("../models/FraudLog");

const RISK_THRESHOLD = 60;
const BLOCK_DURATION = 15 * 60 * 1000; // 15 minutes

const addRisk = async (user, points, action, ipAddress) => {
  user.riskScore += points;

  if (user.riskScore >= RISK_THRESHOLD) {
    user.isBlocked = true;
    user.blockUntil = new Date(Date.now() + BLOCK_DURATION);
  }

  await user.save();

  await FraudLog.create({
    userId: user._id,
    action,
    riskAdded: points,
    totalRisk: user.riskScore,
    ipAddress,
  });
};

const checkIfBlocked = (user) => {
  if (user.isBlocked && user.blockUntil > new Date()) {
    return true;
  }

  if (user.blockUntil && user.blockUntil <= new Date()) {
    user.isBlocked = false;
    user.riskScore = 0;
    user.loginAttempts = 0;
    user.blockUntil = null;
    user.save();
  }

  return false;
};

module.exports = {
  addRisk,
  checkIfBlocked,
};
