const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/send-message", async (req, res) => {
  const { name, email, message } = req.body;

  console.log("Incoming data:", name, email, message);
  console.log("EMAIL:", process.env.EMAIL);
  console.log("EMAIL_PASS LENGTH:", process.env.EMAIL_PASS?.length);

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
port: 587,
secure: false, // IMPORTANT
auth: {
  user: process.env.EMAIL,
  pass: process.env.EMAIL_PASS,
},
tls: {
  rejectUnauthorized: false,
},
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL}>`,
      to: process.env.EMAIL,
      replyTo: email,
      subject: "New Portfolio Message",
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Mail error:", error);
    res.status(500).json({ success: false });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
