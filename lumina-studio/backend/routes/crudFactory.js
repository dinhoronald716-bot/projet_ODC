import { Router } from "express";
import { nanoid } from "nanoid";
import { db } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

/**
 * Crée un routeur REST complet (GET liste, GET un, POST, PUT, DELETE)
 * pour une collection donnée de la base de données locale.
 * Lecture publique, écriture réservée à l'administrateur (JWT).
 */
export function createCrudRouter(collectionName) {
  const router = Router();

  router.get("/", (req, res) => {
    res.json(db.getAll(collectionName));
  });

  router.get("/:id", (req, res) => {
    const item = db.getById(collectionName, req.params.id);
    if (!item) return res.status(404).json({ error: "Élément introuvable." });
    res.json(item);
  });

  router.post("/", requireAuth, (req, res) => {
    const item = { id: nanoid(), ...req.body };
    db.insert(collectionName, item);
    res.status(201).json(item);
  });

  router.put("/:id", requireAuth, (req, res) => {
    const updated = db.update(collectionName, req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Élément introuvable." });
    res.json(updated);
  });

  router.delete("/:id", requireAuth, (req, res) => {
    const ok = db.remove(collectionName, req.params.id);
    if (!ok) return res.status(404).json({ error: "Élément introuvable." });
    res.status(204).end();
  });

  return router;
}
