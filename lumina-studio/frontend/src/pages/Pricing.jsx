import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import PricingTable from "../components/PricingTable.jsx";
import { api } from "../api.js";

export default function Pricing() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    api.get("/pricing").then(setPlans).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Tarifs — Forfaits Mariage, Corporate, Immobilier & Abonnement"
        description="Consultez la grille tarifaire transparente de LUMINA STUDIO : mariage signature à 3 500 €, corporate à 250 € par collaborateur, immobilier de prestige à 1 200 € et abonnement content B2B à 1 800 € par mois."
        path="/tarifs"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Nos forfaits</p>
          <h1>Une transparence tarifaire totale</h1>
          <p className="page-hero__lead">
            Nos tarifs standards sont indiqués hors taxes. Chaque projet peut également faire l'objet
            d'un devis personnalisé selon vos besoins spécifiques.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {plans.length > 0 && (
            <ScrollReveal>
              <PricingTable plans={plans} />
            </ScrollReveal>
          )}

          <ScrollReveal delay={0.15} className="pricing-note">
            <p>
              Besoin d'une prestation sur mesure, d'une licence d'usage étendue ou d'un déplacement à
              l'international ? Contactez-nous pour un devis personnalisé.
            </p>
            <Link to="/contact" className="btn btn-outline-dark">
              Demander un devis personnalisé <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
