// seed.js — Peuple la base de données locale avec le contenu éditorial complet
// du site LUMINA STUDIO. Lancer avec : npm run seed
import { db } from "./db.js";
import { nanoid } from "nanoid";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Images de démonstration (libres de droit, à remplacer par vos propres
// photographies via le panneau Admin > Portfolio > Ajouter une image).
const img = (seed, tags) => `https://loremflickr.com/1200/800/${tags}/all?lock=${seed}`;

const services = [
  {
    id: nanoid(),
    slug: "mariage-signature",
    title: "Mariage Signature",
    shortDescription:
      "Deux photographes d'exception vous accompagnent des préparatifs au bal, pour une narration visuelle intemporelle de votre union.",
    description:
      "Notre offre Mariage Signature capture l'émotion intime de votre journée avec une double focale artistique et narrative. Présence de deux photographes du matin des préparatifs jusqu'au bal, direction artistique complète, et une sélection rigoureuse de plus de 600 photographies retouchées à la main dans notre style signature clair-obscur.",
    icon: "Heart",
    image: img(1, "wedding,couple"),
    deliverables: [
      "600+ photos retouchées en haute définition",
      "1 album d'art relié main, papier Hahnemühle",
      "Galerie en ligne privée et sécurisée",
      "Coffret de livraison en lin noir"
    ],
    category: "b2c",
    order: 1
  },
  {
    id: nanoid(),
    slug: "corporate-portrait-art",
    title: "Corporate & Portrait d'Art",
    shortDescription:
      "Séances de portraits exécutifs en studio ou dans vos locaux, avec une retouche « Fine Art » digne des plus grands magazines.",
    description:
      "Sublimez l'image de vos collaborateurs et dirigeants grâce à des séances de portraits exécutifs éclairées comme en studio de mode. Chaque portrait bénéficie d'une retouche de peau avancée et d'un étalonnage cinématique pour une cohérence visuelle irréprochable sur tous vos supports corporate.",
    icon: "Briefcase",
    image: img(2, "portrait,executive"),
    deliverables: [
      "5 portraits retouchés par collaborateur",
      "Retouche avancée « Fine Art »",
      "Livraison sécurisée multi-format (web & impression)",
      "Séance en studio ou sur site"
    ],
    category: "b2b",
    order: 2
  },
  {
    id: nanoid(),
    slug: "immobilier-prestige",
    title: "Immobilier de Prestige",
    shortDescription:
      "Prises de vue HDR intérieures et extérieures et captation aérienne par drone certifié DGAC pour sublimer les biens d'exception.",
    description:
      "Nos pilotes certifiés DGAC et notre parc de capteurs Moyen Format subliment chaque bien immobilier haut de gamme. Rendus HDR d'une précision chirurgicale, plans aériens cinématiques et vidéo de présentation : l'écrin visuel à la hauteur de votre patrimoine.",
    icon: "Building2",
    image: img(3, "architecture,luxury,villa"),
    deliverables: [
      "25 visuels haute définition intérieurs/extérieurs",
      "1 clip vidéo aérien de 1min30",
      "Captation drone certifiée DGAC",
      "Livraison en 72h ouvrées"
    ],
    category: "b2b",
    order: 3
  },
  {
    id: nanoid(),
    slug: "pack-content-mensuel",
    title: "Pack Content Mensuel B2B",
    shortDescription:
      "Un abonnement de création de contenu premium pour alimenter vos réseaux sociaux et votre site e-commerce, mois après mois.",
    description:
      "Confiez-nous la production régulière de vos contenus visuels : photos produits, ambiances de marque et formats courts pour réseaux sociaux. Un flux continu et cohérent, pensé pour renforcer votre positionnement haut de gamme sans effort de coordination de votre côté.",
    icon: "Repeat",
    image: img(4, "product,studio,brand"),
    deliverables: [
      "40 photos produits / ambiance par mois",
      "5 reels ou shorts par mois",
      "Direction artistique cohérente sur la durée",
      "Sans engagement, résiliable à tout moment"
    ],
    category: "b2b",
    order: 4
  }
];

const pricing = [
  {
    id: nanoid(),
    serviceSlug: "mariage-signature",
    name: "Mariage Signature",
    price: "3 500 €",
    unit: "par événement",
    highlight: true,
    features: [
      "2 photographes présents toute la journée",
      "600+ photos retouchées",
      "1 album d'art fait main",
      "Galerie en ligne privée sécurisée"
    ]
  },
  {
    id: nanoid(),
    serviceSlug: "corporate-portrait-art",
    name: "Corporate Executive",
    price: "250 €",
    unit: "par collaborateur (min. 5)",
    highlight: false,
    features: [
      "5 portraits retouchés par personne",
      "Retouche Fine Art avancée",
      "Séance en studio ou sur site",
      "Livraison multi-format"
    ]
  },
  {
    id: nanoid(),
    serviceSlug: "immobilier-prestige",
    name: "Immobilier & Drone Prestige",
    price: "1 200 €",
    unit: "par propriété",
    highlight: false,
    features: [
      "25 photos HDR intérieures/extérieures",
      "Captation drone 8K certifiée DGAC",
      "1 clip vidéo de 1min30",
      "Livraison en 72h ouvrées"
    ]
  },
  {
    id: nanoid(),
    serviceSlug: "pack-content-mensuel",
    name: "Abonnement Content B2B",
    price: "1 800 €",
    unit: "par mois",
    highlight: false,
    features: [
      "40 photos produits / ambiance",
      "5 reels / shorts par mois",
      "Direction artistique continue",
      "Sans engagement"
    ]
  }
];

const portfolio = [
  { id: nanoid(), title: "Mariage au château de Prague", category: "Mariage", image: img(11, "wedding,church"), description: "Cérémonie et réception, lumière naturelle et clair-obscur." },
  { id: nanoid(), title: "Villa contemporaine, vue aérienne", category: "Immobilier", image: img(12, "villa,drone,architecture"), description: "Captation drone 8K d'une propriété de prestige." },
  { id: nanoid(), title: "Portrait exécutif — Direction Générale", category: "Corporate", image: img(13, "portrait,business"), description: "Séance en studio, lumière calibrée Profoto." },
  { id: nanoid(), title: "Préparatifs de mariée", category: "Mariage", image: img(14, "bride,wedding,dress"), description: "Instants intimes capturés en lumière naturelle." },
  { id: nanoid(), title: "Boutique-hôtel de luxe", category: "Corporate", image: img(15, "hotel,interior,luxury"), description: "Reportage d'ambiance pour un boutique-hôtel cinq étoiles." },
  { id: nanoid(), title: "Domaine viticole vu du ciel", category: "Immobilier", image: img(16, "vineyard,aerial"), description: "Vue aérienne panoramique au lever du soleil." },
  { id: nanoid(), title: "Alliance et détails du jour J", category: "Mariage", image: img(17, "rings,wedding,details"), description: "Macro-photographie des détails précieux du mariage." },
  { id: nanoid(), title: "Campagne produit — Collection été", category: "Mode", image: img(18, "fashion,product,studio"), description: "Shooting produit pour une marque de prêt-à-porter." },
  { id: nanoid(), title: "Bal & premières danses", category: "Mariage", image: img(19, "dancefloor,wedding,night"), description: "Ambiance nocturne, jeux de lumière artistiques." }
];

const testimonials = [
  {
    id: nanoid(),
    name: "Éléonore & Jean",
    role: "Mariés, mai 2026",
    quote:
      "Une équipe d'une discrétion et d'un professionnalisme rares. Nos photos racontent notre histoire avec une poésie que nous n'espérions même pas.",
    avatar: img(21, "portrait,couple"),
    rating: 5
  },
  {
    id: nanoid(),
    name: "Marc D.",
    role: "Directeur, Boutique-Hôtel Le Riviera",
    quote:
      "LUMINA STUDIO a transformé notre communication visuelle. Les rendus drone et les photos d'intérieur ont un niveau de finition digne des plus grands groupes hôteliers.",
    avatar: img(22, "portrait,man,business"),
    rating: 5
  },
  {
    id: nanoid(),
    name: "Sophie R.",
    role: "Directrice Marketing, Maison de Mode",
    quote:
      "L'abonnement Content Mensuel nous a fait gagner un temps précieux tout en élevant significativement la qualité de notre feed Instagram.",
    avatar: img(23, "portrait,woman,business"),
    rating: 5
  },
  {
    id: nanoid(),
    name: "Antoine & Camille",
    role: "Mariés, septembre 2025",
    quote:
      "Le coffret de livraison à lui seul valait le déplacement. Un service haut de gamme du premier rendez-vous jusqu'à la remise de l'album.",
    avatar: img(24, "portrait,couple,outdoor"),
    rating: 5
  }
];

const blog = [
  {
    id: nanoid(),
    slug: "choisir-photographe-mariage-haut-de-gamme",
    title: "Comment choisir son photographe de mariage haut de gamme en 2026",
    excerpt:
      "Les critères essentiels pour sélectionner un photographe capable de sublimer votre journée sans compromis sur l'exigence artistique.",
    content:
      "Choisir son photographe de mariage est l'une des décisions les plus déterminantes dans l'organisation d'une union d'exception. Au-delà du simple book, il convient d'évaluer la cohérence artistique du portfolio, la qualité de la relation humaine instaurée dès le premier échange, et la capacité du studio à gérer une équipe complète (photographe, retoucheur, éventuellement pilote de drone) avec la même exigence de bout en bout. Chez LUMINA STUDIO, nous considérons chaque mariage comme une œuvre à part entière : la lumière est étudiée en amont, la direction artistique est co-construite avec les mariés, et chaque tirage final est validé selon un standard muséal. Un bon photographe haut de gamme se distingue également par sa discrétion durant la journée et par la sécurité apportée à vos données (galerie privée chiffrée, sauvegardes redondantes). Enfin, la question du support de livraison a toute son importance : un album relié à la main sur papier d'art n'a rien à voir avec un simple fichier numérique, et transforme vos souvenirs en un véritable patrimoine familial transmissible.",
    image: img(31, "wedding,photographer"),
    date: "2026-06-02",
    author: "Alexandre D., Directeur Artistique",
    category: "Mariage",
    readTime: "5 min"
  },
  {
    id: nanoid(),
    slug: "photographie-immobiliere-drone-tendances",
    title: "Photographie immobilière et drone : les tendances 2026 de l'immobilier de prestige",
    excerpt:
      "HDR, captation aérienne 8K et vidéo cinématique : comment les biens d'exception se vendent désormais grâce à l'image.",
    content:
      "Le marché de l'immobilier de prestige s'est profondément transformé avec l'essor de la captation aérienne par drone et des rendus HDR haute définition. Les acquéreurs internationaux, souvent distants, se forgent une première impression déterminante à travers les visuels diffusés en ligne. Un bien d'exception mérite une mise en scène à la hauteur : lumière naturelle maîtrisée, angles architecturaux pensés, et une vidéo aérienne capable de révéler l'environnement paysager du bien (domaine, littoral, vignoble). La réglementation DGAC impose par ailleurs des certifications strictes aux opérateurs de drone professionnels, gage de sécurité et de qualité pour nos clients. Chez LUMINA STUDIO, chaque mission immobilière associe un pilote certifié, un photographe d'architecture et un monteur spécialisé en étalonnage cinématique, pour une livraison sous 72 heures ouvrées.",
    image: img(32, "drone,realestate"),
    date: "2026-05-18",
    author: "Thomas L., Photographe & Pilote Drone",
    category: "Immobilier",
    readTime: "4 min"
  },
  {
    id: nanoid(),
    slug: "portrait-corporate-image-de-marque",
    title: "Portrait corporate : pourquoi investir dans l'image de vos dirigeants",
    excerpt:
      "Un portrait exécutif de qualité renforce la crédibilité et la mémorabilité de votre marque personnelle et corporate.",
    content:
      "Dans un monde professionnel où LinkedIn et les sites d'entreprise sont souvent le premier point de contact, la qualité du portrait corporate est un investissement stratégique trop souvent négligé. Un éclairage maîtrisé, une direction artistique cohérente avec la charte de marque, et une retouche subtile mais précise participent directement à la perception de sérieux et d'excellence d'une organisation. Chez LUMINA STUDIO, nos séances de portrait exécutif s'appuient sur un éclairage de studio Profoto modulable, en studio comme dans vos locaux, pour une cohérence visuelle sur l'ensemble de vos supports de communication.",
    image: img(33, "portrait,office"),
    date: "2026-04-30",
    author: "Elena R., Chef Retoucheuse",
    category: "Corporate",
    readTime: "3 min"
  },
  {
    id: nanoid(),
    slug: "creation-contenu-reseaux-sociaux-marques-luxe",
    title: "Création de contenu pour réseaux sociaux : la méthode des marques de luxe",
    excerpt:
      "Comment structurer une grille Instagram cohérente et un flux de contenu régulier sans sacrifier l'exigence artistique.",
    content:
      "Les marques de luxe qui réussissent sur les réseaux sociaux appliquent une discipline visuelle stricte : alternance maîtrisée entre photographie de produit et contenu d'ambiance, cohérence chromatique sur l'ensemble de la grille, et régularité de publication. Notre Pack Content Mensuel B2B a été conçu pour répondre à cette exigence : chaque mois, une équipe dédiée produit un ensemble de visuels et de formats courts (reels, shorts) pensés pour s'intégrer harmonieusement dans votre identité de marque, sans que vous ayez à gérer la coordination créative au quotidien.",
    image: img(34, "socialmedia,brand,content"),
    date: "2026-04-10",
    author: "Sophie M., Studio Manager",
    category: "Marketing",
    readTime: "4 min"
  }
];

const faq = [
  {
    id: nanoid(),
    question: "Quels sont vos délais de livraison ?",
    answer:
      "Les délais varient selon la prestation : 72h ouvrées pour l'immobilier, 3 à 4 semaines pour un mariage complet (le temps d'une sélection et retouche minutieuse), et une livraison mensuelle continue pour les abonnements corporate."
  },
  {
    id: nanoid(),
    question: "Intervenez-vous en dehors de votre région ?",
    answer:
      "Oui, notre équipe se déplace en France et à l'international pour les mariages et projets immobiliers d'exception. Les frais de déplacement sont calculés au cas par cas et communiqués avant signature du devis."
  },
  {
    id: nanoid(),
    question: "Comment se déroule la sécurisation de nos données et photos ?",
    answer:
      "Toutes nos données sont chiffrées, sauvegardées quotidiennement sur serveur local puis répliquées sur un cloud souverain basé en Europe. Vos galeries en ligne sont protégées par accès privé et sécurisé."
  },
  {
    id: nanoid(),
    question: "Vos pilotes de drone sont-ils certifiés ?",
    answer:
      "Oui, l'ensemble de nos opérateurs drone possèdent une certification DGAC en cours de validité et suivent une formation continue ainsi qu'une veille réglementaire bi-mensuelle."
  },
  {
    id: nanoid(),
    question: "Proposons-nous des forfaits sur mesure ?",
    answer:
      "Notre grille tarifaire présente nos forfaits standards, mais chaque projet peut faire l'objet d'un devis personnalisé selon vos besoins spécifiques (durée, nombre de livrables, exclusivité de licence d'usage)."
  },
  {
    id: nanoid(),
    question: "Quel est le mode de paiement et les modalités d'acompte ?",
    answer:
      "Un acompte de 30% est demandé à la signature du devis pour bloquer la date, le solde étant réglé à la livraison des livrables finaux. Virement bancaire et carte bancaire sont acceptés."
  },
  {
    id: nanoid(),
    question: "Puis-je résilier mon abonnement Pack Content Mensuel à tout moment ?",
    answer:
      "Oui, notre abonnement B2B est sans engagement et résiliable à tout moment avec un simple préavis de 30 jours."
  },
  {
    id: nanoid(),
    question: "Utilisez-vous l'intelligence artificielle dans votre post-production ?",
    answer:
      "L'IA est utilisée ponctuellement en post-production pour assister certaines retouches techniques (par exemple le nettoyage de ciel ou l'optimisation du bruit numérique), toujours sous supervision humaine et dans le respect de l'intégrité artistique de chaque image."
  }
];

// Compte administrateur (mot de passe haché) — modifiable via .env
const adminEmail = process.env.ADMIN_EMAIL || "admin@luminastudio.fr";
const adminPasswordPlain = process.env.ADMIN_PASSWORD || "LuminaAdmin2026!";
const adminPasswordHash = bcrypt.hashSync(adminPasswordPlain, 10);

const settings = {
  siteName: "LUMINA STUDIO",
  tagline: "Capturer l'essentiel, sublimer l'émotion",
  email: "partenaires@luminastudio.com",
  phone: "+33 (0)1 72 83 91 00",
  address: "12 Rue de la Paix, 75002 Paris",
  instagram: "https://instagram.com/luminastudio",
  admin: { email: adminEmail, passwordHash: adminPasswordHash }
};

db.setAll("services", services);
db.setAll("pricing", pricing);
db.setAll("portfolio", portfolio);
db.setAll("testimonials", testimonials);
db.setAll("blog", blog);
db.setAll("faq", faq);
db.setAll("messages", []);

// settings est un objet, pas un tableau : écriture directe dans db.json
const dbPath = path.join(__dirname, "data", "db.json");
const current = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
current.settings = settings;
fs.writeFileSync(dbPath, JSON.stringify(current, null, 2), "utf-8");

console.log("✅ Base de données initialisée avec le contenu LUMINA STUDIO.");
console.log(`   Identifiants admin -> email: ${adminEmail} / mot de passe: ${adminPasswordPlain}`);
