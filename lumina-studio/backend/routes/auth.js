import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { JWT_SECRET } from "../middleware/auth.js";
import { requireAuth } from "../middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "data", "db.json");

const router = Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email et mot de passe requis." });
  }

  const data = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const admin = data.settings?.admin;

  if (!admin || email.toLowerCase() !== admin.email.toLowerCase()) {
    return res.status(401).json({ error: "Identifiants incorrects." });
  }

  const valid = bcrypt.compareSync(password, admin.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Identifiants incorrects." });
  }

  const token = jwt.sign({ email: admin.email, role: "admin" }, JWT_SECRET, {
    expiresIn: "12h"
  });

  res.json({ token, email: admin.email });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ email: req.admin.email, role: req.admin.role });
});

export default router;
