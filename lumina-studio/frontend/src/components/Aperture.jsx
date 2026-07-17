import React from "react";
import "./Aperture.css";

/**
 * Motif signature de LUMINA STUDIO : un diaphragme optique qui s'ouvre.
 * Référence directe à la charte graphique : "jeu subtil d'espaces négatifs
 * évoquant l'ouverture d'un diaphragme et la trajectoire de la lumière."
 */
export default function Aperture({ size = 260, blades = 8, animate = true, className = "" }) {
  const bladeAngle = 360 / blades;

  return (
    <svg
      className={`aperture ${animate ? "aperture--animate" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="98" className="aperture__ring" />
      <g className="aperture__blades">
        {Array.from({ length: blades }).map((_, i) => (
          <path
            key={i}
            className="aperture__blade"
            style={{ animationDelay: `${i * 0.045}s` }}
            d="M100 8 L138 62 L100 78 L62 62 Z"
            transform={`rotate(${i * bladeAngle} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="20" className="aperture__core" />
    </svg>
  );
}
