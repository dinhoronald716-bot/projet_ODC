import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2, UploadCloud } from "lucide-react";
import { api } from "../../api.js";
import { ADMIN_SCHEMAS } from "./adminSchemas.js";

const emptyFromSchema = (schema) => {
  const obj = {};
  schema.fields.forEach((f) => {
    obj[f.name] = f.type === "list" ? [] : f.type === "checkbox" ? false : "";
  });
  return obj;
};

export default function AdminCollection({ collection, title }) {
  const schema = ADMIN_SCHEMAS[collection];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyFromSchema(schema));
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    api.get(`/${collection}`).then(setItems).finally(() => setLoading(false));
  }

  useEffect(load, [collection]); // eslint-disable-line react-hooks/exhaustive-deps

  function openCreate() {
    setEditingId(null);
    setForm(emptyFromSchema(schema));
    setError("");
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingId(item.id);
    const draft = emptyFromSchema(schema);
    schema.fields.forEach((f) => {
      draft[f.name] = item[f.name] ?? draft[f.name];
    });
    setForm(draft);
    setError("");
    setModalOpen(true);
  }

  function updateField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleImageUpload(name, file) {
    if (!file) return;
    setUploadingField(name);
    try {
      const { url } = await api.upload(file);
      updateField(name, url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingField(null);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { ...form };
      schema.fields.forEach((f) => {
        if (f.type === "number") payload[f.name] = payload[f.name] === "" ? undefined : Number(payload[f.name]);
      });

      if (editingId) {
        const updated = await api.put(`/${collection}/${editingId}`, payload);
        setItems((list) => list.map((i) => (i.id === editingId ? updated : i)));
      } else {
        const created = await api.post(`/${collection}`, payload, true);
        setItems((list) => [...list, created]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!confirm(`Supprimer « ${schema.itemTitle(item)} » ? Cette action est irréversible.`)) return;
    await api.del(`/${collection}/${item.id}`);
    setItems((list) => list.filter((i) => i.id !== item.id));
  }

  const imageField = schema.fields.find((f) => f.type === "image");

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>{title}</h1>
          <p>Gérez le contenu « {title.toLowerCase()} » affiché sur le site public.</p>
        </div>
      </div>

      <div className="admin-toolbar">
        <button className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} /> Ajouter {schema.label}
        </button>
      </div>

      {!loading && items.length === 0 && (
        <div className="inbox-empty">Aucun élément pour le moment. Ajoutez-en un pour commencer.</div>
      )}

      {items.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              {imageField && <th></th>}
              <th>Titre</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                {imageField && (
                  <td style={{ width: 70 }}>
                    {item[imageField.name] && (
                      <img className="admin-table__thumb" src={item[imageField.name]} alt="" />
                    )}
                  </td>
                )}
                <td>{schema.itemTitle(item)}</td>
                <td>
                  <div className="admin-table__actions">
                    <button onClick={() => openEdit(item)} aria-label="Modifier"><Pencil size={15} /></button>
                    <button className="danger" onClick={() => handleDelete(item)} aria-label="Supprimer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modalOpen && (
        <div className="admin-modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="admin-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2>{editingId ? "Modifier" : "Ajouter"} {schema.label}</h2>

            {schema.fields.map((f) => (
              <div className="field" key={f.name}>
                <label htmlFor={f.name}>{f.label}</label>

                {f.type === "textarea" && (
                  <textarea
                    id={f.name}
                    required={f.required}
                    value={form[f.name] || ""}
                    onChange={(e) => updateField(f.name, e.target.value)}
                  />
                )}

                {f.type === "text" && (
                  <input
                    id={f.name}
                    type="text"
                    required={f.required}
                    value={form[f.name] || ""}
                    onChange={(e) => updateField(f.name, e.target.value)}
                  />
                )}

                {f.type === "number" && (
                  <input
                    id={f.name}
                    type="number"
                    required={f.required}
                    value={form[f.name] ?? ""}
                    onChange={(e) => updateField(f.name, e.target.value)}
                  />
                )}

                {f.type === "date" && (
                  <input
                    id={f.name}
                    type="date"
                    required={f.required}
                    value={form[f.name] ? String(form[f.name]).slice(0, 10) : ""}
                    onChange={(e) => updateField(f.name, e.target.value)}
                  />
                )}

                {f.type === "checkbox" && (
                  <input
                    id={f.name}
                    type="checkbox"
                    style={{ width: 20, height: 20 }}
                    checked={!!form[f.name]}
                    onChange={(e) => updateField(f.name, e.target.checked)}
                  />
                )}

                {f.type === "select" && (
                  <select
                    id={f.name}
                    value={form[f.name] || ""}
                    onChange={(e) => updateField(f.name, e.target.value)}
                  >
                    <option value="">Sélectionner…</option>
                    {f.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                )}

                {f.type === "list" && (
                  <textarea
                    id={f.name}
                    value={(form[f.name] || []).join("\n")}
                    onChange={(e) => updateField(f.name, e.target.value.split("\n"))}
                    placeholder="Une ligne = un élément"
                  />
                )}

                {f.type === "image" && (
                  <div className="image-upload-field">
                    {form[f.name] ? (
                      <img className="image-upload-field__preview" src={form[f.name]} alt="" />
                    ) : (
                      <div className="image-upload-field__preview" />
                    )}
                    <div className="image-upload-field__actions">
                      <label className="image-upload-field__btn">
                        {uploadingField === f.name ? <Loader2 size={14} className="spin" /> : <UploadCloud size={14} />}
                        {uploadingField === f.name ? "Envoi…" : "Téléverser une image"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(f.name, e.target.files[0])}
                        />
                      </label>
                      <input
                        className="image-upload-field__url"
                        type="text"
                        placeholder="ou coller une URL d'image"
                        value={form[f.name] || ""}
                        onChange={(e) => updateField(f.name, e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}

            {error && <p className="form-error">{error}</p>}

            <div className="admin-modal__footer">
              <button type="button" className="btn btn-outline-dark" onClick={() => setModalOpen(false)}>
                <X size={15} /> Annuler
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <Loader2 size={15} className="spin" /> : null}
                {saving ? "Enregistrement…" : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
