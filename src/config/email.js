
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify Gmail connection
const verifyEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log("Gmail SMTP Connected Successfully!");
    return true;
  } catch (error) {
    console.error("Gmail SMTP Error:", error.message);
    throw error;
  }
};

// Send OTP Email
const sendOTPEmail = async (email, otp, purpose) => {
  const isSignup = purpose === "signup";

  const subject = isSignup
    ? "Verify Your Email Address"
    : "Reset Your Password";

  const title = isSignup
    ? "Email Verification"
    : "Password Reset";

  const message = isSignup
    ? "Use the OTP below to verify your email address."
    : "Use the OTP below to reset your password.";

  const mailOptions = {
    from: `"My Auth App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:25px;border:1px solid #ddd;border-radius:12px;">
        <h2>${title}</h2>
        <p>${message}</p>
        <h1 style="letter-spacing:8px;color:#2563eb;">${otp}</h1>
        <p>This OTP expires in 5 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  transporter,
  verifyEmailConnection,
  sendOTPEmail,
};
