import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import SEO from "../components/SEO.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { api } from "../api.js";
import "./Contact.css";

export default function Contact() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.get("/settings").then(setSettings).catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="Contact — Demandez votre devis personnalisé"
        description="Contactez LUMINA STUDIO pour votre mariage, votre séance corporate, votre reportage immobilier par drone ou votre abonnement de contenu de marque. Réponse sous 48h."
        path="/contact"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Parlons de votre projet</p>
          <h1>Un premier échange, sans engagement</h1>
          <p className="page-hero__lead">
            Décrivez-nous votre besoin : nous revenons vers vous sous 48h ouvrées avec des
            recommandations et un devis personnalisé.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <ScrollReveal className="contact-layout__info">
            <h2>Coordonnées</h2>
            <hr className="gold-rule" />
            <ul className="contact-info-list">
              {settings?.address && (
                <li><MapPin size={18} /> <span>{settings.address}</span></li>
              )}
              {settings?.phone && (
                <li><Phone size={18} /> <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a></li>
              )}
              {settings?.email && (
                <li><Mail size={18} /> <a href={`mailto:${settings.email}`}>{settings.email}</a></li>
              )}
              <li><Clock size={18} /> <span>Lun – Sam, 9h – 19h (sur rendez-vous)</span></li>
            </ul>

            <div className="contact-info-note">
              <p>
                Pour les demandes de mariage, nous vous recommandons de nous contacter au moins
                6 mois à l'avance afin de garantir la disponibilité de votre date.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="contact-layout__form shadow-card">
            <h2>Envoyer une demande</h2>
            <hr className="gold-rule" />
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
