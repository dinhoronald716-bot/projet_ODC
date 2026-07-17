// Décrit la forme des champs pour chaque collection éditable depuis l'admin.
// Types de champs supportés : text, textarea, number, select, checkbox, image, list
export const ADMIN_SCHEMAS = {
  services: {
    label: "un service",
    itemTitle: (item) => item.title,
    fields: [
      { name: "title", label: "Titre", type: "text", required: true },
      { name: "slug", label: "Identifiant URL (slug)", type: "text", required: true },
      { name: "shortDescription", label: "Description courte", type: "textarea" },
      { name: "description", label: "Description complète", type: "textarea" },
      { name: "icon", label: "Icône (nom Lucide, ex: Heart, Camera, Briefcase)", type: "text" },
      { name: "image", label: "Image", type: "image" },
      {
        name: "category",
        label: "Catégorie",
        type: "select",
        options: [
          { value: "b2c", label: "Particuliers (B2C)" },
          { value: "b2b", label: "Entreprises (B2B)" }
        ]
      },
      { name: "order", label: "Ordre d'affichage", type: "number" },
      { name: "deliverables", label: "Livrables (un par ligne)", type: "list" }
    ]
  },
  portfolio: {
    label: "une photo",
    itemTitle: (item) => item.title,
    fields: [
      { name: "title", label: "Titre", type: "text", required: true },
      { name: "category", label: "Catégorie (ex: Mariage, Immobilier, Corporate, Mode)", type: "text" },
      { name: "image", label: "Image", type: "image", required: true },
      { name: "description", label: "Description", type: "textarea" }
    ]
  },
  testimonials: {
    label: "un témoignage",
    itemTitle: (item) => item.name,
    fields: [
      { name: "name", label: "Nom", type: "text", required: true },
      { name: "role", label: "Rôle / contexte", type: "text" },
      { name: "quote", label: "Témoignage", type: "textarea", required: true },
      { name: "avatar", label: "Photo", type: "image" },
      { name: "rating", label: "Note (1 à 5)", type: "number" }
    ]
  },
  blog: {
    label: "un article",
    itemTitle: (item) => item.title,
    fields: [
      { name: "title", label: "Titre", type: "text", required: true },
      { name: "slug", label: "Identifiant URL (slug)", type: "text", required: true },
      { name: "category", label: "Catégorie", type: "text" },
      { name: "excerpt", label: "Résumé (aperçu liste)", type: "textarea" },
      { name: "content", label: "Contenu complet de l'article", type: "textarea" },
      { name: "image", label: "Image d'illustration", type: "image" },
      { name: "author", label: "Auteur", type: "text" },
      { name: "date", label: "Date de publication", type: "date" },
      { name: "readTime", label: "Temps de lecture (ex: 5 min)", type: "text" }
    ]
  },
  pricing: {
    label: "un forfait",
    itemTitle: (item) => item.name,
    fields: [
      { name: "name", label: "Nom du forfait", type: "text", required: true },
      { name: "serviceSlug", label: "Service associé (slug)", type: "text" },
      { name: "price", label: "Prix (ex: 3 500 €)", type: "text", required: true },
      { name: "unit", label: "Unité (ex: par événement)", type: "text" },
      { name: "highlight", label: "Mettre en avant ce forfait", type: "checkbox" },
      { name: "features", label: "Caractéristiques (une par ligne)", type: "list" }
    ]
  },
  faq: {
    label: "une question",
    itemTitle: (item) => item.question,
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Réponse", type: "textarea", required: true }
    ]
  }
};
