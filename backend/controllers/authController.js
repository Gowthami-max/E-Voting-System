const User = require("../models/User");
const Otp = require("../models/Otp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { addRisk, checkIfBlocked } = require("../middleware/fraudEngine");
const RISK = require("../utils/riskCalculator");
const sendOTPEmail = require("../utils/emailService");
const crypto = require("crypto");

// Generate 6 digit OTP
const generateOTP = require("../utils/otpGenerator");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, voterId } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      voterId,
    });

    const otp = generateOTP();

    await Otp.create({
      email,
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    await sendOTPEmail(email, otp);

    res.json({ message: "Registered. OTP sent to email." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// VERIFY OTP
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email, otp });

    if (!record)
      return res.status(400).json({ message: "Invalid OTP" });

    if (record.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    await User.updateOne({ email }, { isEmailVerified: true });

    await Otp.deleteMany({ email });

    res.json({ message: "Email verified successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const ip = req.ip;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (!user.isEmailVerified)
      return res.status(403).json({ message: "Verify email first" });

    if (checkIfBlocked(user))
      return res.status(403).json({ message: "Account temporarily blocked" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      user.loginAttempts += 1;
      await addRisk(user, RISK.WRONG_PASSWORD, "Wrong Password", ip);

      if (user.loginAttempts >= 3) {
        user.isBlocked = true;
        user.blockUntil = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();
      }

      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Successful login
    user.loginAttempts = 0;
    user.riskScore = 0;
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
