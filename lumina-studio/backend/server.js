import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import messagesRoutes from "./routes/messages.js";
import uploadRoutes from "./routes/upload.js";
import { createCrudRouter } from "./routes/crudFactory.js";
import { db } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "5mb" }));

// Fichiers uploadés (images) servis statiquement
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use("/uploads", express.static(uploadsDir));

// Routes d'authentification & inbox
app.use("/api/auth", authRoutes);
app.use("/api/messages", messagesRoutes);
app.use("/api/upload", uploadRoutes);

// Routes CRUD génériques pour le contenu éditorial
app.use("/api/services", createCrudRouter("services"));
app.use("/api/portfolio", createCrudRouter("portfolio"));
app.use("/api/testimonials", createCrudRouter("testimonials"));
app.use("/api/blog", createCrudRouter("blog"));
app.use("/api/pricing", createCrudRouter("pricing"));
app.use("/api/faq", createCrudRouter("faq"));

// Paramètres publics du site (nom, contact, réseaux sociaux)
app.get("/api/settings", (req, res) => {
  const { admin, ...publicSettings } = db.settings();
  res.json(publicSettings);
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "lumina-studio-backend" });
});

// Déploiement simplifié : si le build du frontend (frontend/dist) existe,
// on le sert directement via ce même serveur Express (même origine, plus
// besoin de proxy en production). En développement, utilisez plutôt
// `npm run dev` séparément sur le frontend (proxy Vite déjà configuré).
const frontendDist = path.join(__dirname, "..", "frontend", "dist");
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get(/^(?!\/api|\/uploads).*/, (req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
  console.log("📦 Frontend build détecté : servi automatiquement par ce serveur.");
}

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Erreur interne du serveur." });
});

app.listen(PORT, () => {
  console.log(`🚀 LUMINA STUDIO API disponible sur http://localhost:${PORT}`);
});
