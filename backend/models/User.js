const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "voter", "observer"],
      required: true,
      index: true
    },

    voterId: {
      type: String,
      unique: true,
      sparse: true,
    },

    walletAddress: {
      type: String,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    mobile: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    // 🔥 Fraud Engine Fields
    riskScore: {
      type: Number,
      default: 0,
    },

    loginAttempts: {
      type: Number,
      default: 0,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    blockUntil: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
