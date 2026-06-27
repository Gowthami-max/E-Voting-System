const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One vote per user
    },

    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
    },

    receiptId: {
      type: String,
      required: true,
      unique: true,
    },

    txHash: {
      type: String,
      required: true,
    },

    blockNumber: {
      type: Number,
      required: true,
    },

    gasUsed: {
      type: String,
      required: true,
    },

    walletAddress: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["CASTED", "FAILED"],
      default: "CASTED",
    },
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

module.exports = mongoose.model("Vote", voteSchema);