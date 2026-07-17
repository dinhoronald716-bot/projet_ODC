import React, { useEffect, useState } from "react";
import { Mail, Phone, Trash2, CheckCircle, Circle } from "lucide-react";
import { api } from "../../api.js";

export default function AdminInbox() {
  const [messages, setMessages] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    api
      .get("/messages")
      .then((data) => {
        setMessages(data);
        if (!selectedId && data.length) setSelectedId(data[0].id);
      })
      .finally(() => setLoading(false));
  }

  useEffect(load, []); // eslint-disable-line react-hooks/exhaustive-deps

  const selected = messages.find((m) => m.id === selectedId);

  async function selectMessage(m) {
    setSelectedId(m.id);
    if (!m.read) {
      const updated = await api.patch(`/messages/${m.id}`, { read: true });
      setMessages((list) => list.map((item) => (item.id === m.id ? updated : item)));
    }
  }

  async function toggleRead(m) {
    const updated = await api.patch(`/messages/${m.id}`, { read: !m.read });
    setMessages((list) => list.map((item) => (item.id === m.id ? updated : item)));
  }

  async function remove(m) {
    if (!confirm(`Supprimer le message de ${m.name} ?`)) return;
    await api.del(`/messages/${m.id}`);
    setMessages((list) => list.filter((item) => item.id !== m.id));
    if (selectedId === m.id) setSelectedId(null);
  }

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Inbox</h1>
          <p>Messages envoyés par les visiteurs depuis le formulaire de contact.</p>
        </div>
      </div>

      {!loading && messages.length === 0 && (
        <div className="inbox-empty">Aucun message reçu pour le moment.</div>
      )}

      {messages.length > 0 && (
        <div className="inbox-layout">
          <div className="inbox-list">
            {messages
              .slice()
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .map((m) => (
                <button
                  key={m.id}
                  className={`inbox-row ${!m.read ? "is-unread" : ""} ${selectedId === m.id ? "is-active" : ""}`}
                  onClick={() => selectMessage(m)}
                >
                  <div className="inbox-row__top">
                    {!m.read && <span className="inbox-row__dot" />}
                    <span className="inbox-row__name">{m.name}</span>
                    <span className="inbox-row__date">
                      {new Date(m.createdAt).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })}
                    </span>
                  </div>
                  <div className="inbox-row__subject">{m.subject}</div>
                </button>
              ))}
          </div>

          <div className="inbox-detail">
            {selected ? (
              <>
                <div className="inbox-detail__header">
                  <div className="inbox-detail__meta">
                    <h3>{selected.name}</h3>
                    <p><Mail size={14} style={{ marginRight: 6 }} /><a href={`mailto:${selected.email}`}>{selected.email}</a></p>
                    {selected.phone && (
                      <p><Phone size={14} style={{ marginRight: 6 }} /><a href={`tel:${selected.phone}`}>{selected.phone}</a></p>
                    )}
                    <p style={{ color: "var(--ink-soft)", fontSize: "0.8rem" }}>
                      Reçu le {new Date(selected.createdAt).toLocaleString("fr-FR")}
                    </p>
                  </div>
                  <div className="inbox-detail__actions">
                    <button onClick={() => toggleRead(selected)}>
                      {selected.read ? <Circle size={14} /> : <CheckCircle size={14} />}
                      {selected.read ? "Marquer non lu" : "Marquer lu"}
                    </button>
                    <button className="danger" onClick={() => remove(selected)}>
                      <Trash2 size={14} /> Supprimer
                    </button>
                  </div>
                </div>
                <span className="badge">{selected.subject}</span>
                <p style={{ marginTop: "1.2rem", whiteSpace: "pre-wrap", color: "var(--ink)" }}>
                  {selected.message}
                </p>
              </>
            ) : (
              <div className="inbox-empty">Sélectionnez un message à gauche.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
