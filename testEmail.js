
require("dotenv").config();

const { verifyEmailConnection } = require("./src/config/email");

const testEmail = async () => {
  try {
    await verifyEmailConnection();
    console.log("Email service is ready!");
    process.exit(0);
  } catch (error) {
    console.error("Email connection test failed.");
    process.exit(1);
  }
};

testEmail();
