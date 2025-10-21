const nodemailer = require("nodemailer");

// 1️⃣ Create transporter (use Gmail or any SMTP service)
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your_email@gmail.com",      // ✅ replace with your email
    pass: "your_app_password_here",    // ✅ use App Password (not your real password)
  },
});

// 2️⃣ Email details
let mailOptions = {
  from: "your_email@gmail.com",
  to: "your_email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent from Node.js using Nodemailer!",
};

// 3️⃣ Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log("Error:", error);
  }
  console.log("Email sent:", info.response);
});
