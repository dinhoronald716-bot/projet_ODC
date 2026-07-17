import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import { api } from "../api.js";

export default function Testimonials() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/testimonials").then(setItems).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Témoignages — Avis de nos clients mariage & entreprises"
        description="Découvrez les témoignages authentiques de nos clients particuliers et professionnels : couples, hôteliers de prestige et directions marketing conquis par LUMINA STUDIO."
        path="/temoignages"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Ils nous font confiance</p>
          <h1>La parole à ceux qui nous ont fait confiance</h1>
          <p className="page-hero__lead">
            La discrétion, l'exigence et la sincérité sont au cœur de chaque prestation. Voici ce que
            nos clients en disent.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {items.map((t, i) => (
              <ScrollReveal key={t.id} delay={(i % 3) * 0.08}>
                <TestimonialCard testimonial={t} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-final">
        <div className="container cta-final__inner">
          <ScrollReveal>
            <h2>Rejoignez nos clients comblés.</h2>
            <p>Racontons ensemble votre histoire en images.</p>
            <Link to="/contact" className="btn btn-primary">
              Démarrer mon projet <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
