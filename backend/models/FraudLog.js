const mongoose = require("mongoose");

const fraudLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    action: {
      type: String,
      required: true,
    },

    riskAdded: {
      type: Number,
      required: true,
    },

    totalRisk: {
      type: Number,
      required: true,
    },

    ipAddress: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FraudLog", fraudLogSchema);
