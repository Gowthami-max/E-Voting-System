const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    party: {
      type: String,
      required: true,
    },

    manifesto: {
      type: String,
    },

    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    voteCount: {
      type: Number,
      default: 0, // Local mirror (blockchain is main source)
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);
