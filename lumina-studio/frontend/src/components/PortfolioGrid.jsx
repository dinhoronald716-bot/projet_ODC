import React, { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import ScrollReveal from "./ScrollReveal.jsx";
import "./PortfolioGrid.css";

export default function PortfolioGrid({ items }) {
  const categories = useMemo(() => ["Tout", ...new Set(items.map((i) => i.category))], [items]);
  const [active, setActive] = useState("Tout");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = active === "Tout" ? items : items.filter((i) => i.category === active);

  function openLightbox(i) {
    setLightboxIndex(i);
  }
  function closeLightbox() {
    setLightboxIndex(null);
  }
  function next(e) {
    e?.stopPropagation();
    setLightboxIndex((i) => (i + 1) % filtered.length);
  }
  function prev(e) {
    e?.stopPropagation();
    setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
  }

  return (
    <div className="portfolio-grid-wrap">
      <div className="portfolio-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`portfolio-filter ${active === cat ? "is-active" : ""}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="portfolio-chessboard">
        {filtered.map((item, i) => {
          // Une case "citation" toutes les 5 images, en écho à la règle
          // "chessboard" de la charte graphique Instagram de la marque.
          const isQuoteTile = i % 5 === 4;
          return (
            <ScrollReveal key={item.id} delay={(i % 4) * 0.06} className={`portfolio-tile ${isQuoteTile ? "portfolio-tile--quote" : ""}`}>
              {isQuoteTile ? (
                <div className="portfolio-quote">
                  <span className="portfolio-quote__mark">“</span>
                  <p>L'art de sublimer chaque instant par la lumière.</p>
                </div>
              ) : (
                <button className="portfolio-image-btn" onClick={() => openLightbox(i)}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="portfolio-tile__overlay">
                    <ZoomIn size={20} />
                    <span className="portfolio-tile__category">{item.category}</span>
                    <span className="portfolio-tile__title">{item.title}</span>
                  </span>
                </button>
              )}
            </ScrollReveal>
          );
        })}
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Fermer">
            <X size={26} />
          </button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Image précédente">
            <ChevronLeft size={30} />
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightboxIndex].image} alt={filtered[lightboxIndex].title} />
            <div className="lightbox__caption">
              <span className="badge">{filtered[lightboxIndex].category}</span>
              <h3>{filtered[lightboxIndex].title}</h3>
              <p>{filtered[lightboxIndex].description}</p>
            </div>
          </div>
          <button className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Image suivante">
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </div>
  );
}
