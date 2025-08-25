const express = require("express");
const { registerUser, loginUser, logout, me } = require("../controllers/authController");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

module.exports = router;
