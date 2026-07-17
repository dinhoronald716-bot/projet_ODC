import React, { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { api } from "../api.js";
import "./ContactForm.css";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.post("/messages", form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  if (status === "success") {
    return (
      <div className="form-success contact-form__success">
        <CheckCircle2 size={22} />
        <div>
          <strong>Message envoyé avec succès.</strong>
          <p>Merci de votre confiance, notre équipe revient vers vous sous 48h ouvrées.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="name">Nom complet *</label>
          <input id="name" required value={form.name} onChange={update("name")} placeholder="Éléonore Dupont" />
        </div>
        <div className="field">
          <label htmlFor="email">Email *</label>
          <input id="email" type="email" required value={form.email} onChange={update("email")} placeholder="vous@exemple.com" />
        </div>
      </div>

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="phone">Téléphone</label>
          <input id="phone" value={form.phone} onChange={update("phone")} placeholder="+33 6 00 00 00 00" />
        </div>
        <div className="field">
          <label htmlFor="subject">Type de projet</label>
          <select id="subject" value={form.subject} onChange={update("subject")}>
            <option value="">Sélectionner…</option>
            <option value="Mariage">Mariage</option>
            <option value="Corporate & Portrait">Corporate & Portrait</option>
            <option value="Immobilier & Drone">Immobilier & Drone</option>
            <option value="Abonnement contenu B2B">Abonnement contenu B2B</option>
            <option value="Autre">Autre demande</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Votre message *</label>
        <textarea
          id="message"
          required
          value={form.message}
          onChange={update("message")}
          placeholder="Décrivez votre projet : date, lieu, style souhaité…"
        />
      </div>

      {status === "error" && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={status === "loading"}>
        {status === "loading" ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
        {status === "loading" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      <p className="form-note">* Champs obligatoires. Vos données restent confidentielles et ne sont jamais partagées.</p>
    </form>
  );
}
