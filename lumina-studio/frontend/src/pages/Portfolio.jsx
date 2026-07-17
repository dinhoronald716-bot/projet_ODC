import React, { useEffect, useState } from "react";
import SEO from "../components/SEO.jsx";
import PortfolioGrid from "../components/PortfolioGrid.jsx";
import { api } from "../api.js";

export default function Portfolio() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/portfolio").then(setItems).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Portfolio — Mariages, Immobilier, Corporate, Mode"
        description="Découvrez le portfolio de LUMINA STUDIO : mariages haut de gamme, propriétés de prestige captées par drone, portraits corporate et campagnes de mode."
        path="/portfolio"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Nos réalisations</p>
          <h1>Un patrimoine visuel en constante évolution</h1>
          <p className="page-hero__lead">
            Chaque image ci-dessous incarne notre exigence de composition et notre maîtrise de la
            lumière naturelle et artificielle.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length > 0 && <PortfolioGrid items={items} />}
        </div>
      </section>
    </>
  );
}
