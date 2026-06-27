const Vote = require("../models/Vote");
const Candidate = require("../models/Candidate");
const User = require("../models/User");
const generateReceipt = require("../utils/receiptGenerator");
const { addRisk, checkIfBlocked } = require("../middleware/fraudEngine");
const RISK = require("../utils/riskCalculator");
const { castVoteOnChain } = require("../config/blockchain");

exports.castVote = async (req, res) => {
  try {
    const { candidateId } = req.body;
    const userId = req.user.id;
    const ip = req.ip;

    // 1️⃣ Check user
    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    // 2️⃣ Check if blocked
    if (checkIfBlocked(user))
      return res.status(403).json({ message: "Account temporarily blocked" });

    // 3️⃣ Prevent duplicate vote
    const existingVote = await Vote.findOne({ userId });
    if (existingVote) {
      await addRisk(
        user,
        RISK.DUPLICATE_VOTE_ATTEMPT,
        "Duplicate Vote Attempt",
        ip
      );
      return res.status(400).json({ message: "You have already voted" });
    }

    // 4️⃣ Prevent duplicate wallet voting
    if (user.walletAddress) {
      const walletVote = await Vote.findOne({
        walletAddress: user.walletAddress,
      });
      if (walletVote) {
        await addRisk(
          user,
          RISK.DUPLICATE_WALLET,
          "Duplicate Wallet Vote",
          ip
        );
        return res.status(400).json({ message: "Wallet already used for voting" });
      }
    }

    // 5️⃣ Validate candidate
    const candidate = await Candidate.findById(candidateId);
    if (!candidate)
      return res.status(404).json({ message: "Candidate not found" });

    // 6️⃣ Generate receipt
    const receiptId = generateReceipt();

    // 7️⃣ 🔗 Call Blockchain
    const blockchainResult = await castVoteOnChain();

    // 8️⃣ Save vote in MongoDB (MATCHING YOUR MODEL)
    const vote = await Vote.create({
      userId,
      candidateId,
      receiptId,
      txHash: blockchainResult.txHash,
      blockNumber: blockchainResult.blockNumber,
      gasUsed: blockchainResult.gasUsed,
      walletAddress: user.walletAddress || null,
      status: "CASTED",
    });

    // 9️⃣ Update local mirror vote count
    candidate.voteCount += 1;
    await candidate.save();

    res.json({
      message: "Vote cast successfully",
      receiptId,
      transactionHash: blockchainResult.txHash,
      blockNumber: blockchainResult.blockNumber,
      gasUsed: blockchainResult.gasUsed,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Voting failed" });
  }
};