const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema(
  {
    votingStartTime: {
      type: Date,
      required: true,
    },

    votingEndTime: {
      type: Date,
      required: true,
    },

    isVotingOpen: {
      type: Boolean,
      default: false,
    },

    isResultPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

electionSchema.pre("save", function(next) {
  if (this.votingStartTime >= this.votingEndTime) {
    return(new Error("Voting end time must be after start time"));
  }
  next();
});

module.exports = mongoose.model("Election", electionSchema);
