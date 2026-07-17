import React from "react";
import { Link } from "react-router-dom";
import Aperture from "../components/Aperture.jsx";
import SEO from "../components/SEO.jsx";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <SEO title="Page introuvable" path="/404" />
      <div className="container" style={{ textAlign: "center" }}>
        <Aperture size={140} className="not-found-aperture" />
        <h1>404 — Page introuvable</h1>
        <p style={{ maxWidth: 460, margin: "0 auto 2rem" }}>
          La page que vous recherchez a peut-être été déplacée ou n'existe plus.
        </p>
        <Link to="/" className="btn btn-outline-dark">Retour à l'accueil</Link>
      </div>
    </section>
  );
}
