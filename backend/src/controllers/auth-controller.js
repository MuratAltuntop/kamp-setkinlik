import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

const INVALID = "Invalid email or password";

function bad(res, message) {
  return res.status(400).json({ error: { message } });
}

function isText(v) {
  return typeof v === "string" && v.trim() !== "";
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!isText(name) || !isText(email) || !isText(password)) {
      return bad(res, "name, email and password are required");
    }
    if (password.length < 6) {
      return bad(res, "Password must be at least 6 characters");
    }
    const normalized = email.trim().toLowerCase();
    if (await User.findOne({ email: normalized })) {
      return res
        .status(409)
        .json({ error: { message: "Email already registered" } });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: normalized, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ error: { message: "Email already registered" } });
    }
    if (err.name === "ValidationError") return bad(res, err.message);
    next(err);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (!isText(email) || !isText(password)) {
      return res.status(401).json({ error: { message: INVALID } });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return res.status(401).json({ error: { message: INVALID } });

    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /auth/me
export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res
        .status(401)
        .json({ error: { message: "Unauthorized" } });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}
