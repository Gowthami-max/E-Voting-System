const transporter = require("../config/emailConfig");

const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "E-Voting Email Verification OTP",
    html: `
      <h3>Your OTP Code</h3>
      <p>Your verification OTP is:</p>
      <h2>${otp}</h2>
      <p>This OTP expires in 5 minutes.</p>
    `,
  });
};

module.exports = sendOTPEmail;
