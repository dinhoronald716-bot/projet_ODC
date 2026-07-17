import { Router } from "express";
import { nanoid } from "nanoid";
import { db } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Un visiteur envoie un message via le formulaire de Contact (public)
router.post("/", (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Nom, email et message sont requis." });
  }

  const entry = {
    id: nanoid(),
    name,
    email,
    phone: phone || "",
    subject: subject || "Demande via le site",
    message,
    read: false,
    createdAt: new Date().toISOString()
  };

  db.insert("messages", entry);
  res.status(201).json({ success: true, message: "Votre message a bien été envoyé. Nous revenons vers vous sous 48h." });
});

// L'admin consulte l'inbox (protégé)
router.get("/", requireAuth, (req, res) => {
  const messages = db.getAll("messages").sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(messages);
});

// Marquer un message comme lu / non-lu
router.patch("/:id", requireAuth, (req, res) => {
  const updated = db.update("messages", req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: "Message introuvable." });
  res.json(updated);
});

// Supprimer un message
router.delete("/:id", requireAuth, (req, res) => {
  const ok = db.remove("messages", req.params.id);
  if (!ok) return res.status(404).json({ error: "Message introuvable." });
  res.status(204).end();
});

export default router;
