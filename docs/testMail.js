require("dotenv").config();
const nodemailer = require("nodemailer");

console.log("EMAIL:", process.env.EMAIL);
console.log("PASS LENGTH:", process.env.EMAIL_PASS?.length);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.sendMail({
  from: process.env.EMAIL,
  to: process.env.EMAIL,
  subject: "Test Email",
  text: "This is a test email",
})
.then(() => console.log("✅ Mail sent"))
.catch(err => console.error("❌ Error:", err));
