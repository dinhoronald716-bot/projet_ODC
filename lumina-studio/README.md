# LUMINA STUDIO — Site Web Complet

Site vitrine premium pour une agence de photographie et de vidéo haut de gamme
(mariages, corporate, immobilier de prestige, contenu de marque), avec panneau
d'administration complet.

## Stack technique

- **Frontend** : React 18 + Vite, React Router, Framer Motion (animations),
  Swiper.js (carrousels), Lucide React (icônes), React Helmet Async (SEO).
- **Backend** : Node.js + Express, authentification par JWT, upload d'images
  (Multer).
- **Base de données** : base de données locale au format JSON
  (`backend/data/db.json`), sans dépendance à un serveur externe. Un moteur de
  lecture/écriture (`backend/db.js`) fournit une API façon base de données
  (CRUD) au-dessus de ce fichier.

Aucun compte externe, aucune clé API, aucun service payant n'est nécessaire :
tout fonctionne en local dès l'installation.

## Structure du projet

```
lumina-studio/
├── backend/              API Express + base de données locale
│   ├── data/db.json       Base de données (générée par le seed)
│   ├── uploads/           Images téléversées depuis l'admin
│   ├── routes/            Routes REST (auth, contenu, messages, upload)
│   ├── middleware/         Middleware d'authentification JWT
│   ├── db.js               Moteur de la base de données locale
│   ├── seed.js             Contenu initial (services, portfolio, blog...)
│   └── server.js            Point d'entrée du serveur
└── frontend/              Application React (Vite)
    └── src/
        ├── components/     Composants réutilisables (Navbar, Carousel...)
        ├── pages/          Accueil, À propos, Services, Portfolio, Tarifs,
        │                   Témoignages, Blog, FAQ, Contact
        └── pages/admin/    Espace d'administration protégé
```

## Installation

Prérequis : Node.js 18 ou supérieur.

### 1. Backend

```bash
cd backend
cp .env.example .env      # puis ajustez les valeurs si besoin
npm install
npm run seed               # crée backend/data/db.json avec le contenu initial
npm run dev                 # démarre l'API sur http://localhost:4000
```

Identifiants admin par défaut (modifiables dans `.env` avant le `npm run seed`) :

- **Email** : `admin@luminastudio.fr`
- **Mot de passe** : `LuminaAdmin2026!`

⚠️ Changez ce mot de passe (variable `ADMIN_PASSWORD` dans `.env`) puis
relancez `npm run seed` avant toute mise en ligne réelle.

### 2. Frontend

Dans un second terminal :

```bash
cd frontend
npm install
npm run dev                 # démarre le site sur http://localhost:5173
```

Le serveur de développement Vite redirige automatiquement les appels
`/api` et `/uploads` vers le backend (voir `vite.config.js`).

Ouvrez **http://localhost:5173** pour le site public, et
**http://localhost:5173/admin/connexion** pour l'espace d'administration.

## Déploiement en production (un seul serveur)

Le backend peut servir directement le frontend compilé, ce qui évite d'avoir
deux serveurs à gérer en production :

```bash
cd frontend && npm run build      # génère frontend/dist
cd ../backend && npm start        # sert l'API + le site sur le même port
```

Ouvrez alors **http://localhost:4000** : le site complet (public + admin) y
est accessible depuis un seul processus Node.

## Fonctionnalités de l'espace admin (`/admin/connexion`)

- **Tableau de bord** : statistiques (messages non lus, nombre de photos,
  d'articles, de témoignages...).
- **Inbox** : tous les messages envoyés depuis le formulaire Contact du site
  public, marquables comme lus/non lus, supprimables.
- **Services, Portfolio, Témoignages, Blog, Tarifs, FAQ** : ajout,
  modification et suppression de contenu, avec **upload d'images en glisser
  ou sélection de fichier** (stockées dans `backend/uploads/` et servies par
  le serveur), ou possibilité de coller directement une URL d'image.

Toutes les actions d'écriture (créer / modifier / supprimer) nécessitent
d'être connecté ; la lecture du contenu reste publique pour alimenter le site
vitrine.

## Contenu par défaut

Le fichier `backend/seed.js` contient tout le contenu éditorial initial en
français (services, portfolio, témoignages, articles de blog, tarifs, FAQ),
rédigé à partir du positionnement de marque de LUMINA STUDIO (haut de gamme,
clair-obscur, technologie drone, mariages et corporate). Les images utilisées
par défaut proviennent de LoremFlickr (banque de photos libres, à but de
démonstration) : remplacez-les par vos propres photographies via l'espace
admin dès que possible.

## Notes de sécurité

- Les mots de passe admin sont hachés avec bcrypt (jamais stockés en clair).
- Les routes d'écriture de l'API sont protégées par un jeton JWT.
- Changez `JWT_SECRET` et `ADMIN_PASSWORD` dans `backend/.env` avant toute
  mise en production réelle.
