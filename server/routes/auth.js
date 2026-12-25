import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

async function register(req, res) {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !email || !password)
      return res.status(400).json({ error: "Name, email and password are required" });
    if (password.length < 6)
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    if (await User.findOne({ email }))
      return res.status(409).json({ error: "An account with this email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    await new User({ name, email, password: hashed, role: "user" }).save();
    res.status(201).json({ message: "Account created" });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Could not create the account" });
  }
}

router.post("/register", register);
router.post("/signup", register); // kept for older clients

router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = email && (await User.findOne({ email }));
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: "Wrong email or password" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    const { _id, name, role, createdAt } = user;
    res.json({ token, user: { _id, name, email: user.email, role, createdAt } });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Could not log in" });
  }
});

export default router;
