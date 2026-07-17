import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Inbox, Camera, Image as ImageIcon, MessageSquareQuote, Newspaper, Tags, HelpCircle } from "lucide-react";
import { api } from "../../api.js";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({});
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/services"),
      api.get("/portfolio"),
      api.get("/testimonials"),
      api.get("/blog"),
      api.get("/pricing"),
      api.get("/faq"),
      api.get("/messages")
    ])
      .then(([services, portfolio, testimonials, blog, pricing, faq, msgs]) => {
        setCounts({
          services: services.length,
          portfolio: portfolio.length,
          testimonials: testimonials.length,
          blog: blog.length,
          pricing: pricing.length,
          faq: faq.length
        });
        setMessages(msgs);
      })
      .catch(() => {});
  }, []);

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Tableau de bord</h1>
          <p>Bienvenue dans l'espace de gestion de LUMINA STUDIO.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <strong>{unread}</strong>
          <span>Messages non lus</span>
        </div>
        <div className="admin-stat-card">
          <strong>{counts.portfolio ?? "—"}</strong>
          <span>Photos au portfolio</span>
        </div>
        <div className="admin-stat-card">
          <strong>{counts.blog ?? "—"}</strong>
          <span>Articles publiés</span>
        </div>
        <div className="admin-stat-card">
          <strong>{counts.testimonials ?? "—"}</strong>
          <span>Témoignages</span>
        </div>
      </div>

      <h3 style={{ marginBottom: "1.2rem" }}>Accès rapide</h3>
      <div className="admin-quick-links">
        <Link to="/admin/inbox" className="admin-quick-link">
          <Inbox size={22} />
          <div><strong>Inbox</strong><span>Lire les messages des visiteurs</span></div>
        </Link>
        <Link to="/admin/services" className="admin-quick-link">
          <Camera size={22} />
          <div><strong>Services</strong><span>{counts.services ?? "—"} prestations</span></div>
        </Link>
        <Link to="/admin/portfolio" className="admin-quick-link">
          <ImageIcon size={22} />
          <div><strong>Portfolio</strong><span>Ajouter de nouvelles photos</span></div>
        </Link>
        <Link to="/admin/temoignages" className="admin-quick-link">
          <MessageSquareQuote size={22} />
          <div><strong>Témoignages</strong><span>{counts.testimonials ?? "—"} avis clients</span></div>
        </Link>
        <Link to="/admin/blog" className="admin-quick-link">
          <Newspaper size={22} />
          <div><strong>Blog</strong><span>{counts.blog ?? "—"} articles</span></div>
        </Link>
        <Link to="/admin/tarifs" className="admin-quick-link">
          <Tags size={22} />
          <div><strong>Tarifs</strong><span>{counts.pricing ?? "—"} forfaits</span></div>
        </Link>
        <Link to="/admin/faq" className="admin-quick-link">
          <HelpCircle size={22} />
          <div><strong>FAQ</strong><span>{counts.faq ?? "—"} questions</span></div>
        </Link>
      </div>
    </div>
  );
}
