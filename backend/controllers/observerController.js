const Vote = require("../models/Vote");

exports.verifyReceipt = async (req, res) => {
  try {
    const { receiptId } = req.body;

    const vote = await Vote.findOne({ receiptId });

    if (!vote) {
      return res.status(404).json({ message: "Invalid receipt" });
    }

    res.json({
      message: "Vote verified successfully",
      status: vote.status,
      timestamp: vote.createdAt,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
