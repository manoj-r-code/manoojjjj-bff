// utils/sendEmail.js
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

const sendEmail = async (to, link) => {
  // console.log("process.env.EMAIL_ID", process.env.EMAIL_ID);
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_ID, // your Gmail address
      pass: process.env.EMAIL_PASS, // app password (NOT your real password)
    },
  });

  const mailOptions = {
    from: '"ChintuVerse 🐾" <manu.ravindra.123@gmail.com>',
    to,
    subject: "Reset Your ChintuVerse Password",
    html: `
      <p>We got a request to reset your ChintuVerse password.</p>
      <p>Click <a href="${link}">here</a> to reset it. This link expires in 1 hour.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
