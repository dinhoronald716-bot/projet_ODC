import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import "./ServiceCard.css";

export default function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.Camera;

  return (
    <div className="service-card shadow-card">
      <div className="service-card__image">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className={`badge service-card__badge ${service.category === "b2b" ? "badge--sky" : ""}`}>
          {service.category === "b2b" ? "Entreprises" : "Particuliers"}
        </span>
      </div>
      <div className="service-card__body">
        <div className="service-card__icon"><Icon size={22} /></div>
        <h3>{service.title}</h3>
        <p>{service.shortDescription}</p>
        <Link to={`/services#${service.slug}`} className="service-card__link">
          Découvrir la prestation <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
