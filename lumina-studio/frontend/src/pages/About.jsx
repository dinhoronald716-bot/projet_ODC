import React from "react";
import { Crown, Sparkles, HeartHandshake, Leaf } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import "./About.css";

const VALUES = [
  {
    icon: Crown,
    title: "Excellence & Rigueur",
    text: "Une attention obsessionnelle portée aux détails, de la prise de vue à la livraison finale."
  },
  {
    icon: Sparkles,
    title: "Créativité & Innovation",
    text: "Exploration constante de nouvelles perspectives techniques, technologiques et artistiques."
  },
  {
    icon: HeartHandshake,
    title: "Orientation Client Premium",
    text: "Une expérience fluide, personnalisée, respectueuse de la confidentialité et empreinte de courtoisie."
  },
  {
    icon: Leaf,
    title: "Éthique & Durabilité",
    text: "Pratiques écoresponsables et transparence tarifaire à chaque étape de notre collaboration."
  }
];

const TEAM = [
  { name: "Alexandre D.", role: "Directeur Artistique", bio: "12 ans d'expérience dans le luxe et l'éditorial. Garant du style de l'agence.", img: "https://loremflickr.com/400/400/portrait,man,studio/all?lock=201" },
  { name: "Sophie M.", role: "Studio Manager", bio: "Responsable de la gestion opérationnelle, des plannings et de la relation client.", img: "https://loremflickr.com/400/400/portrait,woman,office/all?lock=202" },
  { name: "Thomas L.", role: "Photographe & Pilote Drone", bio: "Spécialiste de la lumière et pilote drone certifié DGAC pour les captations d'art.", img: "https://loremflickr.com/400/400/portrait,man,outdoor/all?lock=203" },
  { name: "Elena R.", role: "Chef Retoucheuse", bio: "Experte en colorimétrie cinéma et en techniques avancées de post-production.", img: "https://loremflickr.com/400/400/portrait,woman,creative/all?lock=204" }
];

const TIMELINE = [
  { year: "2024", title: "L'idée initiale", text: "Constat d'une pénurie d'acteurs haut de gamme intégrés à double expertise B2C / B2B." },
  { year: "2025", title: "Validation du modèle", text: "Tests pilotes de projets de mariages de luxe et d'architecture prestigieuse." },
  { year: "Q1 2026", title: "Structuration", text: "Élaboration du plan marketing, de la grille tarifaire et du cahier des charges." },
  { year: "2026", title: "Grand lancement", text: "Acquisition des technologies Moyen Format et ouverture officielle du studio." }
];

export default function About() {
  return (
    <>
      <SEO
        title="À propos — Notre histoire, notre vision"
        description="Découvrez la vision, la mission et les valeurs de LUMINA STUDIO, agence de photographie premium fondée sur l'excellence artistique et l'innovation technologique."
        path="/a-propos"
      />

      <section className="page-hero page-hero--about">
        <div className="container">
          <p className="eyebrow">À propos de LUMINA STUDIO</p>
          <h1>L'art de sublimer la réalité</h1>
          <p className="page-hero__lead">
            LUMINA STUDIO n'est pas simplement une agence de photographie. Nous créons des pièces de
            patrimoine visuel d'une qualité inégalée, à la croisée de l'art traditionnel et de
            l'innovation technologique.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2 about-mission">
          <ScrollReveal>
            <p className="eyebrow">Notre vision</p>
            <h2>Devenir la référence de l'imagerie premium</h2>
            <hr className="gold-rule" />
            <p>
              Devenir la référence absolue de l'imagerie premium à l'échelle nationale d'ici 5 ans,
              reconnue pour sa capacité à fusionner l'authenticité de l'art photographique traditionnel
              avec les innovations technologiques les plus pointues.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="eyebrow">Notre mission</p>
            <h2>Sublimer chaque instant</h2>
            <hr className="gold-rule" />
            <p>
              Sublimer chaque instant, chaque produit et chaque espace à travers une lumière et une
              composition parfaites. Nous accompagnons nos clients dans la création d'un patrimoine
              visuel intemporel et performant.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">Ce qui nous anime</p>
            <h2>Nos valeurs fondamentales</h2>
            <hr className="gold-rule" />
          </ScrollReveal>
          <div className="grid-4">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.08} className="value-card">
                <v.icon size={26} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">Genèse & évolution</p>
            <h2>Notre histoire</h2>
            <hr className="gold-rule" />
          </ScrollReveal>
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <ScrollReveal key={t.year} delay={i * 0.1} className="timeline__item">
                <span className="timeline__year">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">L'équipe</p>
            <h2>Une équipe d'experts passionnés</h2>
            <hr className="gold-rule" />
          </ScrollReveal>
          <div className="grid-4">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.08} className="team-card">
                <img src={member.img} alt={member.name} loading="lazy" />
                <h3>{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p>{member.bio}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
