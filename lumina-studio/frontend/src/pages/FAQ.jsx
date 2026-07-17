import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import { api } from "../api.js";

export default function FAQ() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/faq").then(setItems).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="FAQ — Questions fréquentes sur nos prestations photo & drone"
        description="Délais de livraison, certifications drone DGAC, sécurité des données, modalités de paiement : toutes les réponses à vos questions sur LUMINA STUDIO."
        path="/faq"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Questions fréquentes</p>
          <h1>Tout ce que vous devez savoir avant de réserver</h1>
          <p className="page-hero__lead">
            Vous ne trouvez pas la réponse à votre question ? Notre équipe se tient à votre
            disposition pour un échange personnalisé.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820, margin: "0 auto" }}>
          {items.length > 0 && (
            <ScrollReveal>
              <FAQAccordion items={items} />
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className="cta-final">
        <div className="container cta-final__inner">
          <ScrollReveal>
            <h2>Une question spécifique à votre projet ?</h2>
            <p>Écrivez-nous, nous répondons sous 48h ouvrées.</p>
            <Link to="/contact" className="btn btn-primary">
              Nous contacter <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
