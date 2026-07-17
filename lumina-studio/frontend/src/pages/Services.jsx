import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { api } from "../api.js";
import "./Services.css";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/services").then(setServices).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Nos Services — Mariage, Corporate, Immobilier, Contenu de marque"
        description="Découvrez les prestations premium de LUMINA STUDIO : mariage signature, portrait corporate d'art, immobilier de prestige par drone et abonnement de création de contenu B2B."
        path="/services"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Nos services</p>
          <h1>Une prestation sur mesure pour chaque exigence</h1>
          <p className="page-hero__lead">
            Particuliers en quête d'un souvenir intemporel ou entreprises en recherche d'une image de
            marque irréprochable : chaque service LUMINA STUDIO est pensé pour une exigence absolue.
          </p>
        </div>
      </section>

      <section className="section services-list">
        <div className="container">
          {services.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.Camera;
            const reversed = i % 2 === 1;
            return (
              <div
                id={service.slug}
                key={service.id}
                className={`service-detail ${reversed ? "service-detail--reversed" : ""}`}
              >
                <ScrollReveal className="service-detail__media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                </ScrollReveal>
                <ScrollReveal delay={0.1} className="service-detail__content">
                  <div className="service-detail__icon"><Icon size={24} /></div>
                  <span className={`badge ${service.category === "b2b" ? "badge--sky" : ""}`}>
                    {service.category === "b2b" ? "Entreprises" : "Particuliers"}
                  </span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <ul className="service-detail__deliverables">
                    {service.deliverables?.map((d, idx) => (
                      <li key={idx}><CheckCircle2 size={17} /> {d}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn btn-primary">
                    Demander un devis <ArrowRight size={16} />
                  </Link>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
