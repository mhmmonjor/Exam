
const crypto = require("crypto");

// Generate secure 6-digit OTP
const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// Create secure OTP hash
const hashOTP = (otp, email, purpose) => {
  const secret = process.env.OTP_SECRET;

  if (!secret) {
    throw new Error("OTP_SECRET is missing from environment variables");
  }

  return crypto
    .createHmac("sha256", secret)
    .update(`${email.toLowerCase()}:${purpose}:${otp}`)
    .digest("hex");
};

// Verify OTP hash safely
const verifyOTP = (otp, storedHash, email, purpose) => {
  const hashedOTP = hashOTP(otp, email, purpose);

  const storedBuffer = Buffer.from(storedHash, "hex");
  const hashedBuffer = Buffer.from(hashedOTP, "hex");

  if (
    storedBuffer.length !== hashedBuffer.length ||
    storedBuffer.length === 0
  ) {
    return false;
  }

  return crypto.timingSafeEqual(storedBuffer, hashedBuffer);
};

module.exports = {
  generateOTP,
  hashOTP,
  verifyOTP,
};
