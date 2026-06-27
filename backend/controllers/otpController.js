const Otp = require("../models/Otp");
const User = require("../models/User");

// Generate OTP
exports.generateOtp = async (req, res) => {
  try {
    const { mobile } = req.body;

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔥 Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 30 * 1000); // 30 seconds

    // Delete old OTP if exists
    await Otp.deleteMany({ userId: user._id });

    await Otp.create({
      userId: user._id,
      otp,
      expiresAt,
    });

    // ⚠️ Here you must integrate SMS service (Twilio/Fast2SMS etc)
    console.log("OTP:", otp); // temporary for testing

    res.status(200).json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};