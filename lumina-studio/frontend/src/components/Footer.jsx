import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { api } from "../api.js";
import Aperture from "./Aperture.jsx";
import "./Footer.css";

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.get("/settings").then(setSettings).catch(() => {});
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <Aperture size={40} animate={false} />
            <span>
              Lu<em>Mina</em> Studio
            </span>
          </div>
          <p>Capturer l'essentiel, sublimer l'émotion. Agence de photographie et de captation drone haut de gamme.</p>
          {settings?.instagram && (
            <a href={settings.instagram} target="_blank" rel="noreferrer" className="footer__social">
              <Instagram size={18} /> Suivre sur Instagram
            </a>
          )}
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/tarifs">Tarifs</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/faq">FAQ</Link>
        </div>

        <div className="footer__col">
          <h4>Studio</h4>
          <Link to="/a-propos">À propos</Link>
          <Link to="/temoignages">Témoignages</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin/connexion" className="footer__admin-link">Espace admin</Link>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          {settings?.address && (
            <p className="footer__contact-item"><MapPin size={16} /> {settings.address}</p>
          )}
          {settings?.phone && (
            <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="footer__contact-item">
              <Phone size={16} /> {settings.phone}
            </a>
          )}
          {settings?.email && (
            <a href={`mailto:${settings.email}`} className="footer__contact-item">
              <Mail size={16} /> {settings.email}
            </a>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} LUMINA STUDIO — Tous droits réservés.</p>
        <p>Site conçu avec exigence, comme chacune de nos images.</p>
      </div>
    </footer>
  );
}
