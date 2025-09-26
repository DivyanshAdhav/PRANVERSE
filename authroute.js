const express = require("express");
const passport = require("./passport");
const { register, login } = require("./authcontroller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Google OAuth
router.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login-failed",
    session: true,
  }),
  (req, res) => {
    // Successful login
    res.redirect("http://localhost:3000"); // redirect to frontend
  }
);

module.exports = router;
