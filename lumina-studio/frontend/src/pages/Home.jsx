import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Award, Sparkles, ShieldCheck } from "lucide-react";
import SEO from "../components/SEO.jsx";
import Aperture from "../components/Aperture.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import Carousel from "../components/Carousel.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import { api } from "../api.js";
import "./Home.css";

const HERO_IMAGES = [
  "https://loremflickr.com/1600/1000/wedding,couple,luxury/all?lock=101",
  "https://loremflickr.com/1600/1000/architecture,villa,aerial/all?lock=102",
  "https://loremflickr.com/1600/1000/portrait,studio,fashion/all?lock=103"
];

export default function Home() {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    api.get("/services").then(setServices).catch(() => {});
    api.get("/testimonials").then(setTestimonials).catch(() => {});
    api.get("/portfolio").then(setPortfolio).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Photographie & Vidéo Premium — Mariage, Corporate, Immobilier"
        description="LUMINA STUDIO sublime vos moments d'exception : mariages haut de gamme, portraits corporate, immobilier de prestige par drone et création de contenu de marque."
        path="/"
      />

      {/* HERO — le diaphragme s'ouvre sur la première image */}
      <section className="hero">
        <div className="hero__bg">
          {HERO_IMAGES.map((src, i) => (
            <img key={i} src={src} alt="" className={`hero__bg-img hero__bg-img--${i}`} />
          ))}
          <div className="hero__scrim" />
        </div>

        <Aperture size={520} className="hero__aperture" />

        <div className="container hero__content">
          <p className="eyebrow hero__eyebrow">Agence de photographie & vidéo premium</p>
          <h1 className="hero__title">
            Capturer l'essentiel,
            <br />
            <em>sublimer</em> l'émotion.
          </h1>
          <p className="hero__subtitle">
            Mariages d'exception, portraits corporate, immobilier de prestige et contenu de marque —
            une signature artistique unique, portée par la maîtrise de la lumière.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">
              Réserver une session <ArrowRight size={16} />
            </Link>
            <Link to="/portfolio" className="btn btn-outline">
              Voir le portfolio
            </Link>
          </div>
        </div>

        <div className="hero__scroll-cue">Faites défiler</div>
      </section>

      {/* CHIFFRES CLÉS */}
      <section className="section stats">
        <div className="container stats__grid">
          <ScrollReveal className="stats__item">
            <Award size={26} />
            <strong>600+</strong>
            <span>photos livrées par mariage signature</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="stats__item">
            <Camera size={26} />
            <strong>8K</strong>
            <span>résolution de nos captations drone DGAC</span>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="stats__item">
            <ShieldCheck size={26} />
            <strong>100%</strong>
            <span>données chiffrées & sauvegardées</span>
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="stats__item">
            <Sparkles size={26} />
            <strong>72h</strong>
            <span>livraison express immobilier</span>
          </ScrollReveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">Nos expertises</p>
            <h2>Une signature esthétique pour chaque instant</h2>
            <hr className="gold-rule" />
            <p>
              Du mariage intime à l'immobilier d'exception, chaque prestation LUMINA STUDIO conjugue maîtrise
              technique et direction artistique sur mesure.
            </p>
          </ScrollReveal>

          <div className="grid-4">
            {services.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 0.08}>
                <ServiceCard service={s} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="section section--dark portfolio-preview">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">Portfolio</p>
            <h2>Un aperçu de nos réalisations</h2>
            <hr className="gold-rule" />
          </ScrollReveal>
        </div>
        <Carousel
          items={portfolio}
          slidesPerView={1.3}
          spaceBetween={20}
          breakpoints={{ 768: { slidesPerView: 2.4 }, 1100: { slidesPerView: 3.4 } }}
          renderItem={(item) => (
            <div className="portfolio-preview__slide">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="portfolio-preview__caption">
                <span className="badge badge--sky">{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          )}
        />
        <div className="container" style={{ textAlign: "center" }}>
          <Link to="/portfolio" className="btn btn-outline">
            Voir tout le portfolio <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="section">
        <div className="container">
          <ScrollReveal className="section-head center">
            <p className="eyebrow">Ils nous font confiance</p>
            <h2>Des expériences racontées avec sincérité</h2>
            <hr className="gold-rule" />
          </ScrollReveal>

          <Carousel
            items={testimonials}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
            renderItem={(t) => <TestimonialCard testimonial={t} />}
          />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-final">
        <div className="container cta-final__inner">
          <ScrollReveal>
            <h2>Votre projet mérite une lumière parfaite.</h2>
            <p>Parlons-en autour d'un premier échange, sans engagement.</p>
            <Link to="/contact" className="btn btn-primary">
              Démarrer mon projet <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
