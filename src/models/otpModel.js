
const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema(
  {
    // User Email
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    // OTP Purpose
    purpose: {
      type: String,
      enum: ["signup", "password_reset"],
      required: true,
    },

    // Hashed OTP (Never store plain OTP)
    otpHash: {
      type: String,
      required: true,
    },

    // OTP Expiration
    expiresAt: {
      type: Date,
      required: true,
    },

    // Wrong OTP Attempts
    attempts: {
      type: Number,
      default: 0,
    },

    // Last OTP Sent Time
    lastSentAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// One OTP record per email and purpose
otpSchema.index(
  { email: 1, purpose: 1 },
  { unique: true }
);

// Automatically delete expired OTP records
otpSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

module.exports = mongoose.model("OTP", otpSchema);
