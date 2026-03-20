// routes/auth.js
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
const User = require("../models/User");
const express = require("express");
const bcrypt = require('bcryptjs');



const router = express.Router();

router.get("/ping-forgot", (req, res) => {    res.status(200).send("pong");
})

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ msg: "No user with that email." });

  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  user.resetPasswordToken = tokenHash;
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

//   const resetLink = `https://chintuverse.com/reset-password?token=${token}`;
  const resetLink = `https://chintuverse.com/reset-password?token=${token}`;

  await sendEmail(email, resetLink);

  res.json({ msg: "Reset email sent. Check your inbox." });
});


// routes/auth.js
router.post("/reset-password", async (req, res) => {
    const { token, newPassword } = req.body;
  
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  
    const user = await User.findOne({
      resetPasswordToken: tokenHash,
      resetPasswordExpires: { $gt: Date.now() },
    });
  
    if (!user) return res.status(400).json({ msg: "Invalid or expired token." });
  
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
  
    await user.save();
  
    res.json({ msg: "Password reset successful. You can now log in." });
  });
  
  module.exports = router;