// db.js
// ---------------------------------------------------------------------------
// Base de données locale, autonome, basée sur un fichier JSON (data/db.json).
// Aucune dépendance à un serveur externe (Postgres/Mongo) : le fichier
// db.json EST la base de données. Une file d'écriture simple évite les
// corruptions en cas d'écritures concurrentes.
// ---------------------------------------------------------------------------
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "data", "db.json");

const defaultData = {
  services: [],
  portfolio: [],
  testimonials: [],
  blog: [],
  pricing: [],
  faq: [],
  messages: [],
  settings: {}
};

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), "utf-8");
  }
}

function readDb() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("[db] fichier db.json corrompu, réinitialisation.", err);
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), "utf-8");
    return { ...defaultData };
  }
}

// Écriture synchrone atomique (fichier temporaire puis renommage). Pour un
// site de cette taille (trafic local/modeste), l'écriture synchrone évite
// toute perte de données liée à un process qui se termine avant la fin
// d'une écriture asynchrone, et reste largement assez rapide.
function writeDb(data) {
  const tmpPath = DB_PATH + ".tmp";
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpPath, DB_PATH);
}

export const db = {
  /** Retourne toute une collection (tableau) */
  getAll(collection) {
    const data = readDb();
    return data[collection] || [];
  },

  /** Retourne un élément par id */
  getById(collection, id) {
    const data = readDb();
    return (data[collection] || []).find((item) => String(item.id) === String(id));
  },

  /** Ajoute un élément à une collection */
  insert(collection, item) {
    const data = readDb();
    if (!data[collection]) data[collection] = [];
    data[collection].push(item);
    writeDb(data);
    return item;
  },

  /** Met à jour un élément par id (fusion partielle) */
  update(collection, id, patch) {
    const data = readDb();
    const list = data[collection] || [];
    const idx = list.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...patch, id: list[idx].id };
    writeDb(data);
    return list[idx];
  },

  /** Supprime un élément par id */
  remove(collection, id) {
    const data = readDb();
    const list = data[collection] || [];
    const idx = list.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return false;
    list.splice(idx, 1);
    writeDb(data);
    return true;
  },

  /** Remplace entièrement une collection (utile pour le seed) */
  setAll(collection, items) {
    const data = readDb();
    data[collection] = items;
    writeDb(data);
    return items;
  },

  settings() {
    const data = readDb();
    return data.settings || {};
  }
};

export default db;
